import { model } from "@medusajs/framework/utils";
import { StorePolicy } from "./store-policy";

export const StoreBranding = model.define("store_branding", {
  id: model
    .id({
      prefix: "sbrand",
    })
    .primaryKey(),
  business_name: model.text(),
  store_name: model.text(),
  store_description: model.text().nullable(),
  logo_url: model.text().nullable(),
  favicon_url: model.text().nullable(),
  primary_color: model.text().default("#000000"),
  secondary_color: model.text().default("#FFFFFF"),
  accent_color: model.text().nullable(),
  font_family: model.text().default("Noto Sans"),
  heading_font_family: model.text().nullable(),
  contact_email: model.text().nullable(),
  contact_phone: model.text().nullable(),
  support_email: model.text().nullable(),
  support_phone: model.text().nullable(),
  business_address: model.text().nullable(),
  business_city: model.text().nullable(),
  business_state: model.text().nullable(),
  business_zip: model.text().nullable(),
  business_country: model.text().nullable(),
  gstin: model.text().nullable(),
  grievance_officer_name: model.text().nullable(),
  grievance_officer_email: model.text().nullable(),
  grievance_officer_phone: model.text().nullable(),
  social_facebook: model.text().nullable(),
  social_instagram: model.text().nullable(),
  social_twitter: model.text().nullable(),
  social_youtube: model.text().nullable(),
  social_linkedin: model.text().nullable(),
  social_pinterest: model.text().nullable(),
  default_currency_code: model.text().default("INR"),
  default_country_code: model.text().default("in"),
  default_locale: model.text().default("en"),
  metadata: model.json().nullable(),
  policies: model.hasMany(() => StorePolicy),
});
