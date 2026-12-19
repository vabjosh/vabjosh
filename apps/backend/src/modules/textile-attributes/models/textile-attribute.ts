import { model } from "@medusajs/framework/utils";
import { AttributeValue } from "./attribute-value";

export const TextileAttribute = model.define("textile_attribute", {
  id: model
    .id({ prefix: "txattr" })
    .primaryKey(),
  name: model.text(),
  code: model.text().unique(),
  description: model.text().nullable(),
  type: model.enum([
    "text",
    "number",
    "select",
    "multi_select",
    "boolean",
  ]),
  unit: model.text().nullable(),
  is_filterable: model.boolean().default(false),
  is_required: model.boolean().default(false),
  display_order: model.number().default(0),
  category_scope: model.json().nullable(),
  metadata: model.json().nullable(),
  values: model.hasMany(() => AttributeValue),
});
