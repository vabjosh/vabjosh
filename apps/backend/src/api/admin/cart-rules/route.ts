import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CART_RULES_MODULE } from "../../../modules/cart-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const cartRulesService = req.scope.resolve(CART_RULES_MODULE)
  const filters: Record<string, unknown> = {}
  if (req.query.product_id) filters.product_id = req.query.product_id
  if (req.query.variant_id) filters.variant_id = req.query.variant_id
  if (req.query.rule_type) filters.rule_type = req.query.rule_type
  if (req.query.is_active !== undefined)
    filters.is_active = req.query.is_active === "true"

  const rules = await cartRulesService.listCartRules(filters, {
    order: { priority: "DESC" },
  })
  res.json({ cart_rules: rules })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const cartRulesService = req.scope.resolve(CART_RULES_MODULE)
  const rule = await cartRulesService.createCartRules(req.body as any)
  res.status(201).json({ cart_rule: rule })
}
