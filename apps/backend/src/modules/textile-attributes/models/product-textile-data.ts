import { model } from "@medusajs/framework/utils";

export const ProductTextileData = model.define("product_textile_data", {
  id: model
    .id({ prefix: "ptxd" })
    .primaryKey(),
  product_id: model.text(),
  attribute_code: model.text(),
  value_text: model.text().nullable(),
  value_number: model.bigNumber().nullable(),
  value_ids: model.json().nullable(),
  metadata: model.json().nullable(),
}).indexes([
  { on: ["product_id", "attribute_code"], unique: true },
]);
