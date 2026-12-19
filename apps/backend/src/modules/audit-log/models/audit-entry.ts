import { model } from "@medusajs/framework/utils";

export const AuditEntry = model.define("audit_entry", {
  id: model.id({ prefix: "audit" }).primaryKey(),
  event_type: model.text().searchable(),
  action: model
    .enum([
      "create",
      "update",
      "delete",
      "login",
      "logout",
      "login_failed",
      "password_change",
      "permission_change",
      "export",
      "import",
      "payment",
      "refund",
      "approval",
      "rejection",
      "consent_given",
      "consent_revoked",
      "data_access",
      "data_deletion",
      "api_access",
      "config_change",
    ])
    .default("api_access"),
  entity_type: model.text().nullable(),
  entity_id: model.text().nullable(),
  actor_type: model
    .enum(["admin", "customer", "system", "api_key"])
    .default("system"),
  actor_id: model.text().nullable(),
  actor_email: model.text().nullable(),
  ip_address: model.text().nullable(),
  user_agent: model.text().nullable(),
  request_method: model.text().nullable(),
  request_path: model.text().nullable(),
  changes: model.json().nullable(),
  previous_state: model.json().nullable(),
  new_state: model.json().nullable(),
  severity: model
    .enum(["info", "warning", "critical"])
    .default("info"),
  metadata: model.json().nullable(),
});
