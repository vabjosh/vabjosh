import { model } from "@medusajs/framework/utils";
import { PackLine } from "./pack-line";

export const WholesalePack = model.define("wholesale_pack", {
  id: model
    .id({ prefix: "wpack" })
    .primaryKey(),
  name: model.text(),
  product_id: model.text(),
  total_units: model.number(),
  pack_price: model.bigNumber().nullable(),
  pack_currency: model.text().default("INR"),
  is_active: model.boolean().default(true),
  metadata: model.json().nullable(),
  lines: model.hasMany(() => PackLine),
});
