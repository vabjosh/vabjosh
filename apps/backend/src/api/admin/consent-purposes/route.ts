import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CONSENT_MANAGEMENT_MODULE } from "../../../modules/consent-management"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.is_active !== undefined)
    filters.is_active = req.query.is_active === "true"

  const [purposes, count] = await service.listAndCountConsentPurposes(
    filters,
    {
      order: { display_order: "ASC" },
      skip: Number(req.query.offset) || 0,
      take: Number(req.query.limit) || 50,
    }
  )

  res.json({ consent_purposes: purposes, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)
  const purpose = await service.createConsentPurposes(req.body as any)
  res.status(201).json({ consent_purpose: purpose })
}
