import { model } from "@medusajs/framework/utils"

const VolumePricingRule = model.define("volume_pricing_rule", {
  id: model.id().primaryKey(),
  name: model.text(),
  product_id: model.text().nullable(),
  product_category_id: model.text().nullable(),
  customer_group_id: model.text().nullable(),
  currency_code: model.text().default("inr"),
  min_quantity: model.number().default(1),
  max_quantity: model.number().nullable(),
  discount_type: model.enum(["percentage", "fixed_amount", "fixed_price"]),
  discount_value: model.bigNumber(),
  priority: model.number().default(0),
  is_active: model.boolean().default(true),
  starts_at: model.dateTime().nullable(),
  ends_at: model.dateTime().nullable(),
  metadata: model.json().nullable(),
})

export default VolumePricingRule
