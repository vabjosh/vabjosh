import { model } from "@medusajs/framework/utils"

const WholesalePricingTier = model.define("wholesale_pricing_tier", {
  id: model.id().primaryKey(),
  name: model.text(),
  slug: model.text().unique(),
  min_order_value: model.bigNumber().default(0),
  discount_percentage: model.bigNumber().default(0),
  requires_approval: model.boolean().default(true),
  customer_group_id: model.text().nullable(),
  is_active: model.boolean().default(true),
  metadata: model.json().nullable(),
})

export default WholesalePricingTier
