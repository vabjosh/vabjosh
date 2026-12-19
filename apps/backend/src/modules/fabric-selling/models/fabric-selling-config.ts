import { model } from "@medusajs/framework/utils";

export const FabricSellingConfig = model.define("fabric_selling_config", {
  id: model
    .id({ prefix: "fscfg" })
    .primaryKey(),
  product_id: model.text().unique(),
  sell_by_length: model.boolean().default(true),
  unit_of_measure: model.enum(["metres", "yards"]).default("metres"),
  smallest_increment: model.number().default(10),
  min_cut_length: model.number().default(10),
  max_cut_length: model.number().nullable(),
  display_unit_label: model.text().default("m"),
  metadata: model.json().nullable(),
});
