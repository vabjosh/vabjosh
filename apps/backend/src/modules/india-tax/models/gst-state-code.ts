import { model } from "@medusajs/framework/utils";

export const GstStateCode = model.define("gst_state_code", {
  id: model.id({ prefix: "gsc" }).primaryKey(),
  state_code: model.text().unique(),
  state_name: model.text(),
  state_tin: model.text(),
  is_union_territory: model.boolean().default(false),
});
