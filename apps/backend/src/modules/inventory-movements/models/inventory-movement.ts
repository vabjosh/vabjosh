import { model } from "@medusajs/framework/utils"

const InventoryMovement = model.define("inventory_movement", {
  id: model.id().primaryKey(),
  inventory_item_id: model.text(),
  stock_location_id: model.text(),
  type: model.enum([
    "adjustment",
    "transfer_in",
    "transfer_out",
    "receipt",
    "return",
    "damage",
    "write_off",
    "count",
    "reservation",
    "release",
  ]),
  reason: model.text().nullable(),
  reference_type: model.text().nullable(),
  reference_id: model.text().nullable(),
  quantity: model.number(),
  previous_quantity: model.number().default(0),
  new_quantity: model.number().default(0),
  lot_number: model.text().nullable(),
  dye_lot_batch_id: model.text().nullable(),
  transfer_location_id: model.text().nullable(),
  performed_by: model.text().nullable(),
  notes: model.text().nullable(),
  metadata: model.json().nullable(),
})

export default InventoryMovement
