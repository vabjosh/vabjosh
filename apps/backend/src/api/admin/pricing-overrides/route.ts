import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.product_id) filters.product_id = req.query.product_id
  if (req.query.variant_id) filters.variant_id = req.query.variant_id
  if (req.query.override_type) filters.override_type = req.query.override_type
  if (req.query.is_active !== undefined)
    filters.is_active = req.query.is_active === "true"

  const [overrides, count] = await service.listAndCountPricingOverrides(
    filters,
    {
      order: { priority: "DESC", created_at: "DESC" },
      skip: Number(req.query.offset) || 0,
      take: Number(req.query.limit) || 50,
    }
  )

  res.json({ pricing_overrides: overrides, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const override = await service.createPricingOverrides(req.body as any)
  res.status(201).json({ pricing_override: override })
}
