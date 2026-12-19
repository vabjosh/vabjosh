import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CART_RULES_MODULE } from "../../../modules/cart-rules"
import { FABRIC_SELLING_MODULE } from "../../../modules/fabric-selling"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const cartRulesService = req.scope.resolve(CART_RULES_MODULE)
  const fabricService = req.scope.resolve(FABRIC_SELLING_MODULE)

  const { variant_id, product_id, quantity, is_b2b } = req.body as {
    variant_id?: string
    product_id?: string
    quantity: number
    is_b2b?: boolean
  }

  const errors: string[] = []

  const rules = await cartRulesService.listCartRules(
    { is_active: true },
    { order: { priority: "DESC" } }
  )

  for (const rule of rules) {
    const matchesProduct =
      !rule.product_id || rule.product_id === product_id
    const matchesVariant =
      !rule.variant_id || rule.variant_id === variant_id

    if (!matchesProduct || !matchesVariant) continue

    switch (rule.rule_type) {
      case "moq":
        if (rule.min_quantity && quantity < rule.min_quantity) {
          errors.push(
            rule.error_message ||
              `Minimum order quantity is ${rule.min_quantity}`
          )
        }
        break

      case "order_multiple":
        if (rule.order_multiple && quantity % rule.order_multiple !== 0) {
          errors.push(
            rule.error_message ||
              `Quantity must be a multiple of ${rule.order_multiple}`
          )
        }
        break

      case "max_quantity":
        if (rule.max_quantity && quantity > rule.max_quantity) {
          errors.push(
            rule.error_message ||
              `Maximum quantity is ${rule.max_quantity}`
          )
        }
        break

      case "b2b_only":
        if (rule.b2b_only && !is_b2b) {
          errors.push(
            rule.error_message ||
              "This product is available only for B2B customers"
          )
        }
        break

      case "wholesale_minimum":
        if (
          rule.wholesale_minimum_units &&
          is_b2b &&
          quantity < rule.wholesale_minimum_units
        ) {
          errors.push(
            rule.error_message ||
              `Wholesale minimum is ${rule.wholesale_minimum_units} units`
          )
        }
        break
    }
  }

  if (product_id) {
    try {
      const fabricConfigs = await fabricService.listFabricSellingConfigs({
        product_id,
      })
      const fabricConfig = fabricConfigs[0]
      if (fabricConfig && fabricConfig.sell_by_length) {
        if (
          fabricConfig.min_cut_length &&
          quantity < fabricConfig.min_cut_length
        ) {
          errors.push(
            `Minimum cut length is ${fabricConfig.min_cut_length} ${fabricConfig.display_unit_label}`
          )
        }
        if (
          fabricConfig.max_cut_length &&
          quantity > fabricConfig.max_cut_length
        ) {
          errors.push(
            `Maximum cut length is ${fabricConfig.max_cut_length} ${fabricConfig.display_unit_label}`
          )
        }
        if (
          fabricConfig.smallest_increment &&
          quantity % fabricConfig.smallest_increment !== 0
        ) {
          errors.push(
            `Quantity must be in increments of ${fabricConfig.smallest_increment} ${fabricConfig.display_unit_label}`
          )
        }
      }
    } catch {
      // no fabric config for this product
    }
  }

  res.json({
    valid: errors.length === 0,
    errors,
  })
}
