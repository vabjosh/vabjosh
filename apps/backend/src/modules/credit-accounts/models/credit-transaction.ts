import { model } from "@medusajs/framework/utils";
import { CreditAccount } from "./credit-account";

export const CreditTransaction = model.define("credit_transaction", {
  id: model.id({ prefix: "crtx" }).primaryKey(),
  credit_account: model.belongsTo(() => CreditAccount, {
    mappedBy: "transactions",
  }),
  type: model
    .enum(["invoice", "payment", "credit_note", "debit_note", "tds_deduction", "write_off", "adjustment"])
    .default("invoice"),
  amount: model.bigNumber(),
  currency_code: model.text().default("INR"),
  reference_type: model.text().nullable(),
  reference_id: model.text().nullable(),
  invoice_number: model.text().nullable(),
  due_date: model.dateTime().nullable(),
  paid_at: model.dateTime().nullable(),
  notes: model.text().nullable(),
});
