import { model } from "@medusajs/framework/utils";

export const NotificationTemplate = model.define("notification_template", {
  id: model.id({ prefix: "ntpl" }).primaryKey(),
  name: model.text().searchable(),
  event_name: model.text(),
  channel: model
    .enum(["email", "sms", "push", "whatsapp", "in_app"])
    .default("email"),
  subject: model.text().nullable(),
  body_template: model.text(),
  is_active: model.boolean().default(true),
  locale: model.text().default("en"),
  metadata: model.json().nullable(),
});
