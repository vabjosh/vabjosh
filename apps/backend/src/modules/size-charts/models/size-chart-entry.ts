import { model } from "@medusajs/framework/utils";
import { SizeChart } from "./size-chart";

export const SizeChartEntry = model.define("size_chart_entry", {
  id: model
    .id({ prefix: "szent" })
    .primaryKey(),
  size_label: model.text(),
  size_system: model.enum(["IN", "UK", "EU", "US"]).default("IN"),
  chest: model.float().nullable(),
  waist: model.float().nullable(),
  hip: model.float().nullable(),
  shoulder: model.float().nullable(),
  length: model.float().nullable(),
  sleeve: model.float().nullable(),
  inseam: model.float().nullable(),
  neck: model.float().nullable(),
  custom_measurements: model.json().nullable(),
  display_order: model.number().default(0),
  size_chart: model.belongsTo(() => SizeChart, {
    mappedBy: "entries",
  }),
});
