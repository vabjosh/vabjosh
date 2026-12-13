import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.product_id) filters.product_id = req.query.product_id
  if (req.query.customer_group_id)
    filters.customer_group_id = req.query.customer_group_id
  if (req.query.currency_code)
    filters.currency_code = req.query.currency_code
  if (req.query.is_active !== undefined)
    filters.is_active = req.query.is_active === "true"

  const [rules, count] = await service.listAndCountVolumePricingRules(
    filters,
    {
      order: { priority: "DESC", min_quantity: "ASC" },
      skip: Number(req.query.offset) || 0,
      take: Number(req.query.limit) || 50,
    }
  )

  res.json({ volume_pricing_rules: rules, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)
  const rule = await service.createVolumePricingRules(req.body as any)
  res.status(201).json({ volume_pricing_rule: rule })
}
