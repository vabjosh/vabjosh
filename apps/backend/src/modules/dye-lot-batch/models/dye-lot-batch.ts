import { model } from "@medusajs/framework/utils"

const DyeLotBatch = model.define("dye_lot_batch", {
  id: model.id().primaryKey(),
  inventory_item_id: model.text(),
  lot_number: model.text(),
  dye_lot: model.text().nullable(),
  batch_date: model.dateTime().nullable(),
  supplier: model.text().nullable(),
  supplier_ref: model.text().nullable(),
  quantity: model.number().default(0),
  quantity_available: model.number().default(0),
  unit: model.text().default("pcs"),
  color_code: model.text().nullable(),
  color_name: model.text().nullable(),
  shrinkage_pct: model.float().nullable(),
  gsm_actual: model.float().nullable(),
  width_actual: model.float().nullable(),
  quality_grade: model.enum(["A", "B", "C", "rejected"]).nullable(),
  inspection_status: model
    .enum(["pending", "passed", "failed", "conditional"])
    .default("pending"),
  notes: model.text().nullable(),
  metadata: model.json().nullable(),
})

export default DyeLotBatch
