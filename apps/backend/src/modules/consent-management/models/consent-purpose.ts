import { model } from "@medusajs/framework/utils"

const ConsentPurpose = model.define("consent_purpose", {
  id: model.id().primaryKey(),
  code: model.text().unique(),
  name: model.text(),
  description: model.text(),
  legal_basis: model
    .enum(["consent", "contract", "legal_obligation", "legitimate_interest"])
    .default("consent"),
  is_required: model.boolean().default(false),
  is_active: model.boolean().default(true),
  data_categories: model.json().nullable(),
  retention_days: model.number().nullable(),
  display_order: model.number().default(0),
  metadata: model.json().nullable(),
})

export default ConsentPurpose
