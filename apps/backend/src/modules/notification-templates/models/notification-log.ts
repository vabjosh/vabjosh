import { model } from "@medusajs/framework/utils";

export const NotificationLog = model.define("notification_log", {
  id: model.id({ prefix: "nlog" }).primaryKey(),
  template_id: model.text().nullable(),
  event_name: model.text(),
  channel: model
    .enum(["email", "sms", "push", "whatsapp", "in_app"])
    .default("email"),
  recipient: model.text(),
  recipient_type: model
    .enum(["customer", "admin", "company"])
    .default("customer"),
  subject: model.text().nullable(),
  body: model.text().nullable(),
  status: model
    .enum(["pending", "sent", "delivered", "failed", "bounced"])
    .default("pending"),
  provider_message_id: model.text().nullable(),
  error_message: model.text().nullable(),
  sent_at: model.dateTime().nullable(),
  delivered_at: model.dateTime().nullable(),
  reference_type: model.text().nullable(),
  reference_id: model.text().nullable(),
  metadata: model.json().nullable(),
});
