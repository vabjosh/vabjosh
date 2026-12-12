import { model } from "@medusajs/framework/utils";
import { TextileAttribute } from "./textile-attribute";

export const AttributeValue = model.define("attribute_value", {
  id: model
    .id({ prefix: "txval" })
    .primaryKey(),
  value: model.text(),
  label: model.text().nullable(),
  display_order: model.number().default(0),
  metadata: model.json().nullable(),
  textile_attribute: model.belongsTo(() => TextileAttribute, {
    mappedBy: "values",
  }),
});
