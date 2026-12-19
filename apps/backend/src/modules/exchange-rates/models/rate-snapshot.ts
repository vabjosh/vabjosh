import { model } from "@medusajs/framework/utils";

export const RateSnapshot = model.define("rate_snapshot", {
  id: model
    .id({
      prefix: "rsnap",
    })
    .primaryKey(),
  source_currency: model.text(),
  target_currency: model.text(),
  rate: model.bigNumber(),
  snapshot_at: model.dateTime(),
  context_type: model.enum(["order", "cart", "quote", "invoice"]),
  context_id: model.text(),
  metadata: model.json().nullable(),
});
