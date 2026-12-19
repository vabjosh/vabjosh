import { model } from "@medusajs/framework/utils";
import { PurchaseOrder } from "./purchase-order";

export const PurchaseOrderItem = model.define("purchase_order_item", {
  id: model.id({ prefix: "poi" }).primaryKey(),
  purchase_order: model.belongsTo(() => PurchaseOrder, {
    mappedBy: "items",
  }),
  product_id: model.text().nullable(),
  variant_id: model.text().nullable(),
  sku: model.text().nullable(),
  title: model.text(),
  quantity: model.number(),
  unit_price: model.bigNumber(),
  tax_amount: model.bigNumber().default(0),
  total: model.bigNumber(),
  metadata: model.json().nullable(),
});
