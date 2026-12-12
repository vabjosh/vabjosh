import { model } from "@medusajs/framework/utils";
import { WholesalePack } from "./wholesale-pack";

export const PackLine = model.define("pack_line", {
  id: model
    .id({ prefix: "pkln" })
    .primaryKey(),
  variant_id: model.text(),
  size_label: model.text(),
  ratio: model.number(),
  quantity: model.number(),
  wholesale_pack: model.belongsTo(() => WholesalePack, {
    mappedBy: "lines",
  }),
});
