import { model } from "@medusajs/framework/utils"

export const ShipmentTracking = model.define("shipment_tracking", {
  id: model.id({ prefix: "shtrk" }).primaryKey(),
  order_id: model.text().searchable(),
  fulfilment_id: model.text().nullable(),
  carrier_code: model.text(),
  carrier_name: model.text(),
  tracking_number: model.text(),
  tracking_url: model.text().nullable(),
  status: model
    .enum([
      "label_created",
      "picked_up",
      "in_transit",
      "out_for_delivery",
      "delivered",
      "failed_attempt",
      "returned_to_sender",
      "exception",
      "cancelled",
    ])
    .default("label_created"),
  estimated_delivery: model.dateTime().nullable(),
  shipped_at: model.dateTime().nullable(),
  delivered_at: model.dateTime().nullable(),
  weight_grams: model.number().nullable(),
  dimensions_json: model.json().nullable(),
  metadata: model.json().nullable(),
})
