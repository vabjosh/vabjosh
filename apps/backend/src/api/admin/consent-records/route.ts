import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CONSENT_MANAGEMENT_MODULE } from "../../../modules/consent-management"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.customer_id) filters.customer_id = req.query.customer_id
  if (req.query.purpose_code) filters.purpose_code = req.query.purpose_code
  if (req.query.status) filters.status = req.query.status

  const [records, count] = await service.listAndCountConsentRecords(filters, {
    order: { granted_at: "DESC" },
    skip: Number(req.query.offset) || 0,
    take: Number(req.query.limit) || 50,
  })

  res.json({ consent_records: records, count })
}
