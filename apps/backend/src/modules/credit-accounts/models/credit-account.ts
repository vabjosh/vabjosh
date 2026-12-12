import { model } from "@medusajs/framework/utils";
import { CreditTransaction } from "./credit-transaction";

export const CreditAccount = model.define("credit_account", {
  id: model.id({ prefix: "cra" }).primaryKey(),
  company_id: model.text(),
  currency_code: model.text().default("INR"),
  credit_limit: model.bigNumber().default(0),
  balance_outstanding: model.bigNumber().default(0),
  balance_available: model.bigNumber().default(0),
  payment_terms_days: model.number().default(30),
  tds_rate_pct: model.number().default(0),
  is_active: model.boolean().default(true),
  last_payment_at: model.dateTime().nullable(),
  overdue_since: model.dateTime().nullable(),
  transactions: model.hasMany(() => CreditTransaction),
});
