import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const tier = await service.retrieveWholesalePricingTier(req.params.id)
  res.json({ wholesale_pricing_tier: tier })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const tier = await service.updateWholesalePricingTiers({
    id: req.params.id,
    ...(req.body as any),
  })
  res.json({ wholesale_pricing_tier: tier })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  await service.deleteWholesalePricingTiers(req.params.id)
  res.json({
    id: req.params.id,
    object: "wholesale_pricing_tier",
    deleted: true,
  })
}
