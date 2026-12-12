import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { AUDIT_LOG_MODULE } from "../../../../modules/audit-log";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const auditService = req.scope.resolve(AUDIT_LOG_MODULE);
  const entry = await auditService.retrieveAuditEntry(req.params.id);
  res.json({ audit_entry: entry });
}
