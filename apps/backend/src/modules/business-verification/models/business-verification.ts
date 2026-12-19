import { model } from "@medusajs/framework/utils";
import { VerificationDocument } from "./verification-document";

export const BusinessVerification = model.define("business_verification", {
  id: model.id({ prefix: "bv" }).primaryKey(),
  company_id: model.text(),
  status: model
    .enum(["submitted", "under_review", "approved", "rejected", "suspended"])
    .default("submitted"),
  gstin: model.text().nullable(),
  pan: model.text().nullable(),
  business_name_on_gst: model.text().nullable(),
  gst_status: model
    .enum(["not_checked", "valid", "invalid", "cancelled", "suspended"])
    .default("not_checked"),
  reviewer_id: model.text().nullable(),
  reviewer_notes: model.text().nullable(),
  reviewed_at: model.dateTime().nullable(),
  submitted_at: model.dateTime().nullable(),
  rejection_reason: model.text().nullable(),
  documents: model.hasMany(() => VerificationDocument),
});
