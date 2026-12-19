import { model } from "@medusajs/framework/utils";

export const InvoiceSequence = model.define("invoice_sequence", {
  id: model.id({ prefix: "inseq" }).primaryKey(),
  financial_year: model.text(),
  prefix: model.text().default("INV"),
  last_number: model.number().default(0),
});
