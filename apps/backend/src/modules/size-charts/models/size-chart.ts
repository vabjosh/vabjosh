import { model } from "@medusajs/framework/utils";
import { SizeChartEntry } from "./size-chart-entry";

export const SizeChart = model.define("size_chart", {
  id: model
    .id({ prefix: "szcht" })
    .primaryKey(),
  name: model.text(),
  category_id: model.text().nullable(),
  brand: model.text().nullable(),
  product_type: model.text().nullable(),
  gender: model.enum(["men", "women", "unisex", "kids", "infant"]).nullable(),
  measurement_unit: model.enum(["cm", "in"]).default("cm"),
  is_active: model.boolean().default(true),
  metadata: model.json().nullable(),
  entries: model.hasMany(() => SizeChartEntry),
});
