import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212131001 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "audit_entry" ("id" text not null, "event_type" text not null, "action" text check ("action" in ('create', 'update', 'delete', 'login', 'logout', 'login_failed', 'password_change', 'permission_change', 'export', 'import', 'payment', 'refund', 'approval', 'rejection', 'consent_given', 'consent_revoked', 'data_access', 'data_deletion', 'api_access', 'config_change')) not null default 'api_access', "entity_type" text null, "entity_id" text null, "actor_type" text check ("actor_type" in ('admin', 'customer', 'system', 'api_key')) not null default 'system', "actor_id" text null, "actor_email" text null, "ip_address" text null, "user_agent" text null, "request_method" text null, "request_path" text null, "changes" jsonb null, "previous_state" jsonb null, "new_state" jsonb null, "severity" text check ("severity" in ('info', 'warning', 'critical')) not null default 'info', "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "audit_entry_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_audit_entry_deleted_at" ON "audit_entry" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "audit_entry" cascade;`);
  }

}
