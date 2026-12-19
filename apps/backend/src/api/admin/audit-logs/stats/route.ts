import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { AUDIT_LOG_MODULE } from "../../../../modules/audit-log";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const auditService = req.scope.resolve(AUDIT_LOG_MODULE);
  const { period = "24h" } = req.query as any;

  const hours = period === "7d" ? 168 : period === "30d" ? 720 : 24;
  const since = new Date(Date.now() - hours * 60 * 60 * 1000);

  const [entries] = await auditService.listAndCountAuditEntries(
    { created_at: { $gte: since } },
    { take: 10000 }
  );

  const byAction = new Map<string, number>();
  const bySeverity = new Map<string, number>();
  const byActorType = new Map<string, number>();
  let loginFailures = 0;

  for (const entry of entries) {
    byAction.set(entry.action, (byAction.get(entry.action) || 0) + 1);
    bySeverity.set(entry.severity, (bySeverity.get(entry.severity) || 0) + 1);
    byActorType.set(
      entry.actor_type,
      (byActorType.get(entry.actor_type) || 0) + 1
    );
    if (entry.action === "login_failed") loginFailures++;
  }

  res.json({
    stats: {
      period,
      total_events: entries.length,
      login_failures: loginFailures,
      by_action: Object.fromEntries(byAction),
      by_severity: Object.fromEntries(bySeverity),
      by_actor_type: Object.fromEntries(byActorType),
    },
  });
}
