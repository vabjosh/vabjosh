import type { MedusaNextFunction, MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { AUDIT_LOG_MODULE } from "../../modules/audit-log";

const AUDITED_METHODS = ["POST", "PUT", "PATCH", "DELETE"];

const ACTION_MAP: Record<string, string> = {
  POST: "create",
  PUT: "update",
  PATCH: "update",
  DELETE: "delete",
};

const SENSITIVE_PATHS = [
  "/admin/users",
  "/admin/api-keys",
  "/admin/payment",
  "/admin/credit-accounts",
  "/admin/invoices",
  "/admin/notification-templates",
];

export async function auditLoggerMiddleware(
  req: MedusaRequest,
  res: MedusaResponse,
  next: MedusaNextFunction
) {
  const startTime = Date.now();

  const originalEnd = res.end.bind(res);
  let responseBody: any;

  (res as any).end = function (chunk: any, ...args: any[]) {
    if (chunk && typeof chunk === "string") {
      try {
        responseBody = JSON.parse(chunk);
      } catch {
        // not JSON
      }
    }
    return originalEnd(chunk, ...args);
  };

  next();

  process.nextTick(async () => {
    try {
      if (!AUDITED_METHODS.includes(req.method)) return;
      if (res.statusCode >= 400) return;

      const auditService = req.scope.resolve(AUDIT_LOG_MODULE);
      const authContext = (req as any).auth_context;

      const isSensitive = SENSITIVE_PATHS.some((p) =>
        req.path.startsWith(p)
      );

      const entityMatch = req.path.match(
        /\/admin\/([a-z-]+)\/([a-zA-Z0-9_]+)/
      );

      await auditService.createAuditEntries({
        event_type: `admin.${entityMatch?.[1] || "action"}.${ACTION_MAP[req.method] || "access"}`,
        action: ACTION_MAP[req.method] || "api_access",
        entity_type: entityMatch?.[1] || null,
        entity_id: entityMatch?.[2] || null,
        actor_type: authContext?.actor_type === "user" ? "admin" : "system",
        actor_id: authContext?.actor_id || null,
        ip_address:
          (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
          req.socket?.remoteAddress ||
          null,
        user_agent: req.headers["user-agent"] || null,
        request_method: req.method,
        request_path: req.path,
        severity: isSensitive ? "warning" : "info",
        metadata: {
          duration_ms: Date.now() - startTime,
          status_code: res.statusCode,
        },
      });
    } catch {
      // audit logging must never break the request
    }
  });
}
