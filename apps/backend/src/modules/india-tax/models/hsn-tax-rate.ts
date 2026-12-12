import { model } from "@medusajs/framework/utils";

export const HsnTaxRate = model.define("hsn_tax_rate", {
  id: model.id({ prefix: "hsn" }).primaryKey(),
  hsn_code: model.text(),
  description: model.text().nullable(),
  gst_rate_pct: model.number(),
  cess_rate_pct: model.number().default(0),
  price_threshold: model.bigNumber().nullable(),
  rate_below_threshold: model.number().nullable(),
  rate_above_threshold: model.number().nullable(),
  effective_from: model.dateTime().nullable(),
  effective_to: model.dateTime().nullable(),
  is_active: model.boolean().default(true),
});
