import { model } from "@medusajs/framework/utils"

const PricingOverride = model.define("pricing_override", {
  id: model.id().primaryKey(),
  product_id: model.text().nullable(),
  variant_id: model.text().nullable(),
  customer_group_id: model.text().nullable(),
  region_id: model.text().nullable(),
  currency_code: model.text().default("inr"),
  override_type: model.enum([
    "sale",
    "clearance",
    "seasonal",
    "launch",
    "festival",
    "bulk",
  ]),
  price: model.bigNumber(),
  compare_at_price: model.bigNumber().nullable(),
  priority: model.number().default(0),
  is_active: model.boolean().default(true),
  starts_at: model.dateTime().nullable(),
  ends_at: model.dateTime().nullable(),
  notes: model.text().nullable(),
  metadata: model.json().nullable(),
})

export default PricingOverride
