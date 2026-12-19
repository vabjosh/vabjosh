import { model } from "@medusajs/framework/utils";

export const PinServiceability = model.define("pin_serviceability", {
  id: model.id({ prefix: "pin" }).primaryKey(),
  pincode: model.text(),
  city: model.text().nullable(),
  district: model.text().nullable(),
  state: model.text().nullable(),
  state_code: model.text().nullable(),
  is_serviceable: model.boolean().default(true),
  cod_available: model.boolean().default(false),
  cod_limit: model.bigNumber().default(0),
  prepaid_available: model.boolean().default(true),
  estimated_delivery_days: model.number().nullable(),
  zone: model.text().nullable(),
  is_metro: model.boolean().default(false),
  courier_partners: model.json().nullable(),
});
