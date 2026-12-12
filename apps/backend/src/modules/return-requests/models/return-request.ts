import { model } from "@medusajs/framework/utils"
import { ReturnRequestItem } from "./return-request-item"

export const ReturnRequest = model.define("return_request", {
  id: model.id({ prefix: "rreq" }).primaryKey(),
  order_id: model.text().searchable(),
  customer_id: model.text(),
  status: model
    .enum([
      "requested",
      "approved",
      "rejected",
      "items_received",
      "refund_initiated",
      "completed",
      "cancelled",
    ])
    .default("requested"),
  request_type: model.enum(["return", "exchange"]).default("return"),
  reason_category: model
    .enum([
      "defective",
      "wrong_item",
      "size_mismatch",
      "color_mismatch",
      "quality_issue",
      "not_as_described",
      "changed_mind",
      "late_delivery",
      "other",
    ])
    .default("other"),
  reason_detail: model.text().nullable(),
  refund_method: model
    .enum(["original_payment", "store_credit", "bank_transfer"])
    .default("original_payment"),
  refund_amount: model.bigNumber().nullable(),
  currency_code: model.text().default("inr"),
  pickup_address_json: model.json().nullable(),
  admin_notes: model.text().nullable(),
  approved_at: model.dateTime().nullable(),
  received_at: model.dateTime().nullable(),
  refunded_at: model.dateTime().nullable(),
  metadata: model.json().nullable(),
  items: model.hasMany(() => ReturnRequestItem),
})
