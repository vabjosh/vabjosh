import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const rule = await service.retrieveVolumePricingRule(req.params.id)
  res.json({ volume_pricing_rule: rule })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const rule = await service.updateVolumePricingRules({
    id: req.params.id,
    ...(req.body as any),
  })
  res.json({ volume_pricing_rule: rule })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  await service.deleteVolumePricingRules(req.params.id)
  res.json({ id: req.params.id, object: "volume_pricing_rule", deleted: true })
}
