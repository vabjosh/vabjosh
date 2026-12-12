import { model } from "@medusajs/framework/utils"

export const CartRule = model.define("cart_rule", {
  id: model.id({ prefix: "crule" }).primaryKey(),
  product_id: model.text().nullable(),
  variant_id: model.text().nullable(),
  product_category_id: model.text().nullable(),
  rule_type: model.enum([
    "moq",
    "order_multiple",
    "max_quantity",
    "b2b_only",
    "wholesale_minimum",
    "fabric_cut",
  ]),
  min_quantity: model.number().nullable(),
  max_quantity: model.number().nullable(),
  order_multiple: model.number().nullable(),
  min_cut_length: model.number().nullable(),
  max_cut_length: model.number().nullable(),
  b2b_only: model.boolean().default(false),
  wholesale_minimum_units: model.number().nullable(),
  error_message: model.text().nullable(),
  is_active: model.boolean().default(true),
  priority: model.number().default(0),
  metadata: model.json().nullable(),
})
