import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212130507 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "notification_log" ("id" text not null, "template_id" text null, "event_name" text not null, "channel" text check ("channel" in ('email', 'sms', 'push', 'whatsapp', 'in_app')) not null default 'email', "recipient" text not null, "recipient_type" text check ("recipient_type" in ('customer', 'admin', 'company')) not null default 'customer', "subject" text null, "body" text null, "status" text check ("status" in ('pending', 'sent', 'delivered', 'failed', 'bounced')) not null default 'pending', "provider_message_id" text null, "error_message" text null, "sent_at" timestamptz null, "delivered_at" timestamptz null, "reference_type" text null, "reference_id" text null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "notification_log_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_notification_log_deleted_at" ON "notification_log" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "notification_template" ("id" text not null, "name" text not null, "event_name" text not null, "channel" text check ("channel" in ('email', 'sms', 'push', 'whatsapp', 'in_app')) not null default 'email', "subject" text null, "body_template" text not null, "is_active" boolean not null default true, "locale" text not null default 'en', "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "notification_template_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_notification_template_deleted_at" ON "notification_template" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "notification_log" cascade;`);

    this.addSql(`drop table if exists "notification_template" cascade;`);
  }

}
