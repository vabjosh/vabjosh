import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { AUDIT_LOG_MODULE } from "../../../modules/audit-log";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const auditService = req.scope.resolve(AUDIT_LOG_MODULE);
  const {
    offset = 0,
    limit = 50,
    action,
    actor_type,
    actor_id,
    entity_type,
    entity_id,
    severity,
    event_type,
    from,
    to,
  } = req.query as any;

  const filters: Record<string, any> = {};
  if (action) filters.action = action;
  if (actor_type) filters.actor_type = actor_type;
  if (actor_id) filters.actor_id = actor_id;
  if (entity_type) filters.entity_type = entity_type;
  if (entity_id) filters.entity_id = entity_id;
  if (severity) filters.severity = severity;
  if (event_type) filters.event_type = event_type;
  if (from || to) {
    filters.created_at = {};
    if (from) filters.created_at.$gte = new Date(from);
    if (to) filters.created_at.$lte = new Date(to);
  }

  const [entries, count] = await auditService.listAndCountAuditEntries(
    filters,
    {
      skip: Number(offset),
      take: Number(limit),
      order: { created_at: "DESC" },
    }
  );

  res.json({
    audit_entries: entries,
    count,
    offset: Number(offset),
    limit: Number(limit),
  });
}
