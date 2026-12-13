import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.is_active !== undefined)
    filters.is_active = req.query.is_active === "true"

  const [tiers, count] = await service.listAndCountWholesalePricingTiers(
    filters,
    {
      order: { min_order_value: "ASC" },
      skip: Number(req.query.offset) || 0,
      take: Number(req.query.limit) || 50,
    }
  )

  res.json({ wholesale_pricing_tiers: tiers, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const tier = await service.createWholesalePricingTiers(req.body as any)
  res.status(201).json({ wholesale_pricing_tier: tier })
}
