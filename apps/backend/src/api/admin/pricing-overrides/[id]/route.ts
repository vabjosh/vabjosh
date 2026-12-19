import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const override = await service.retrievePricingOverride(req.params.id)
  res.json({ pricing_override: override })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const override = await service.updatePricingOverrides({
    id: req.params.id,
    ...(req.body as any),
  })
  res.json({ pricing_override: override })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  await service.deletePricingOverrides(req.params.id)
  res.json({ id: req.params.id, object: "pricing_override", deleted: true })
}
