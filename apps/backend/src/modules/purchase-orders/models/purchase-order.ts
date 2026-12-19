import { model } from "@medusajs/framework/utils";
import { PurchaseOrderItem } from "./purchase-order-item";

export const PurchaseOrder = model.define("purchase_order", {
  id: model.id({ prefix: "po" }).primaryKey(),
  po_number: model.text().unique(),
  company_id: model.text(),
  customer_id: model.text(),
  order_id: model.text().nullable(),
  quote_id: model.text().nullable(),
  status: model
    .enum(["draft", "submitted", "acknowledged", "partially_fulfilled", "fulfilled", "cancelled"])
    .default("draft"),
  currency_code: model.text().default("INR"),
  subtotal: model.bigNumber().default(0),
  tax_total: model.bigNumber().default(0),
  total: model.bigNumber().default(0),
  po_date: model.dateTime().nullable(),
  expected_delivery_date: model.dateTime().nullable(),
  delivery_address: model.json().nullable(),
  billing_address: model.json().nullable(),
  po_file_url: model.text().nullable(),
  notes: model.text().nullable(),
  items: model.hasMany(() => PurchaseOrderItem),
});
