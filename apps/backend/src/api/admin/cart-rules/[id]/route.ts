import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CART_RULES_MODULE } from "../../../../modules/cart-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const cartRulesService = req.scope.resolve(CART_RULES_MODULE)
  const rule = await cartRulesService.retrieveCartRule(req.params.id)
  res.json({ cart_rule: rule })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const cartRulesService = req.scope.resolve(CART_RULES_MODULE)
  const rule = await cartRulesService.updateCartRules({
    id: req.params.id,
    ...(req.body as any),
  })
  res.json({ cart_rule: rule })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const cartRulesService = req.scope.resolve(CART_RULES_MODULE)
  await cartRulesService.deleteCartRules(req.params.id)
  res.json({ id: req.params.id, object: "cart_rule", deleted: true })
}
