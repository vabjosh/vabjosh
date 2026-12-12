import { model } from "@medusajs/framework/utils";
import { Employee } from "./employee";

export const Company = model.define("company", {
  id: model
    .id({
      prefix: "comp",
    })
    .primaryKey(),
  name: model.text(),
  email: model.text(),
  phone: model.text().nullable(),
  address: model.text().nullable(),
  city: model.text().nullable(),
  state: model.text().nullable(),
  zip: model.text().nullable(),
  country: model.text().nullable(),
  logo_url: model.text().nullable(),
  currency_code: model.text().nullable(),
  spending_limit_reset_frequency: model
    .enum(["never", "daily", "weekly", "monthly", "yearly"])
    .default("monthly"),
  gstin: model.text().nullable(),
  pan: model.text().nullable(),
  tax_id: model.text().nullable(),
  business_type: model
    .enum(["sole_proprietorship", "partnership", "llp", "pvt_ltd", "ltd", "opc", "trust", "other"])
    .default("other"),
  verification_status: model
    .enum(["unverified", "pending", "verified", "rejected", "suspended"])
    .default("unverified"),
  wholesale_tier_id: model.text().nullable(),
  employees: model.hasMany(() => Employee),
});
