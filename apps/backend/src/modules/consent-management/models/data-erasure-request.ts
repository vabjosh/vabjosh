import { model } from "@medusajs/framework/utils"

const DataErasureRequest = model.define("data_erasure_request", {
  id: model.id().primaryKey(),
  customer_id: model.text(),
  status: model
    .enum(["pending", "processing", "completed", "rejected"])
    .default("pending"),
  requested_at: model.dateTime(),
  processed_at: model.dateTime().nullable(),
  completed_at: model.dateTime().nullable(),
  processed_by: model.text().nullable(),
  rejection_reason: model.text().nullable(),
  data_categories: model.json().nullable(),
  notes: model.text().nullable(),
  metadata: model.json().nullable(),
})

export default DataErasureRequest
