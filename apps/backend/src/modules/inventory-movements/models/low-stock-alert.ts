import { model } from "@medusajs/framework/utils"

const LowStockAlert = model.define("low_stock_alert", {
  id: model.id().primaryKey(),
  inventory_item_id: model.text(),
  stock_location_id: model.text().nullable(),
  threshold: model.number().default(10),
  is_active: model.boolean().default(true),
  last_triggered_at: model.dateTime().nullable(),
  notify_emails: model.json().nullable(),
  metadata: model.json().nullable(),
})

export default LowStockAlert
