import { model } from "@medusajs/framework/utils";

export const ExchangeRate = model.define("exchange_rate", {
  id: model
    .id({
      prefix: "exrate",
    })
    .primaryKey(),
  source_currency: model.text(),
  target_currency: model.text(),
  rate: model.bigNumber(),
  inverse_rate: model.bigNumber(),
  source: model.enum(["rbi", "ecb", "manual"]).default("manual"),
  fetched_at: model.dateTime(),
  valid_from: model.dateTime(),
  valid_until: model.dateTime().nullable(),
  is_active: model.boolean().default(true),
  metadata: model.json().nullable(),
});
