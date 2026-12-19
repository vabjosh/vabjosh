import { model } from "@medusajs/framework/utils"

const ConsentRecord = model.define("consent_record", {
  id: model.id().primaryKey(),
  customer_id: model.text(),
  purpose_code: model.text(),
  status: model.enum(["granted", "withdrawn", "expired"]).default("granted"),
  granted_at: model.dateTime(),
  withdrawn_at: model.dateTime().nullable(),
  expires_at: model.dateTime().nullable(),
  ip_address: model.text().nullable(),
  user_agent: model.text().nullable(),
  consent_text_version: model.text().nullable(),
  withdrawal_reason: model.text().nullable(),
  metadata: model.json().nullable(),
})

export default ConsentRecord
