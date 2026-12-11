import { model } from "@medusajs/framework/utils";
import { StoreBranding } from "./store-branding";

export const StorePolicy = model.define("store_policy", {
  id: model
    .id({
      prefix: "spol",
    })
    .primaryKey(),
  type: model.enum([
    "return_policy",
    "shipping_policy",
    "terms_and_conditions",
    "privacy_policy",
    "refund_policy",
    "cancellation_policy",
    "other",
  ]),
  title: model.text(),
  content: model.text(),
  is_published: model.boolean().default(false),
  locale: model.text().default("en"),
  metadata: model.json().nullable(),
  store_branding: model.belongsTo(() => StoreBranding, {
    mappedBy: "policies",
  }),
});
