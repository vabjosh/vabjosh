import { model } from "@medusajs/framework/utils";
import { BusinessVerification } from "./business-verification";

export const VerificationDocument = model.define("verification_document", {
  id: model.id({ prefix: "vdoc" }).primaryKey(),
  business_verification: model.belongsTo(() => BusinessVerification, {
    mappedBy: "documents",
  }),
  document_type: model
    .enum([
      "gstin_certificate",
      "pan_card",
      "incorporation_certificate",
      "address_proof",
      "bank_statement",
      "cancelled_cheque",
      "msme_certificate",
      "import_export_code",
      "other",
    ])
    .default("other"),
  file_url: model.text(),
  file_name: model.text().nullable(),
  file_size: model.number().nullable(),
  mime_type: model.text().nullable(),
  upload_notes: model.text().nullable(),
});
