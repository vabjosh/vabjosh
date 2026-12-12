import { model } from "@medusajs/framework/utils"
import { ReturnRequest } from "./return-request"

export const ReturnRequestItem = model.define("return_request_item", {
  id: model.id({ prefix: "rritem" }).primaryKey(),
  return_request: model.belongsTo(() => ReturnRequest, {
    mappedBy: "items",
  }),
  line_item_id: model.text(),
  variant_id: model.text().nullable(),
  quantity: model.number(),
  reason: model.text().nullable(),
  condition: model
    .enum(["unopened", "used", "damaged", "defective"])
    .default("unopened"),
  metadata: model.json().nullable(),
})
