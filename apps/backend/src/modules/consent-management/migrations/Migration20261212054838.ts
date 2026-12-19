import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212054838 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "consent_purpose" drop constraint if exists "consent_purpose_code_unique";`);
    this.addSql(`create table if not exists "consent_purpose" ("id" text not null, "code" text not null, "name" text not null, "description" text not null, "legal_basis" text check ("legal_basis" in ('consent', 'contract', 'legal_obligation', 'legitimate_interest')) not null default 'consent', "is_required" boolean not null default false, "is_active" boolean not null default true, "data_categories" jsonb null, "retention_days" integer null, "display_order" integer not null default 0, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "consent_purpose_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_consent_purpose_code_unique" ON "consent_purpose" ("code") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_consent_purpose_deleted_at" ON "consent_purpose" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "consent_record" ("id" text not null, "customer_id" text not null, "purpose_code" text not null, "status" text check ("status" in ('granted', 'withdrawn', 'expired')) not null default 'granted', "granted_at" timestamptz not null, "withdrawn_at" timestamptz null, "expires_at" timestamptz null, "ip_address" text null, "user_agent" text null, "consent_text_version" text null, "withdrawal_reason" text null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "consent_record_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_consent_record_deleted_at" ON "consent_record" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "data_erasure_request" ("id" text not null, "customer_id" text not null, "status" text check ("status" in ('pending', 'processing', 'completed', 'rejected')) not null default 'pending', "requested_at" timestamptz not null, "processed_at" timestamptz null, "completed_at" timestamptz null, "processed_by" text null, "rejection_reason" text null, "data_categories" jsonb null, "notes" text null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "data_erasure_request_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_data_erasure_request_deleted_at" ON "data_erasure_request" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "consent_purpose" cascade;`);

    this.addSql(`drop table if exists "consent_record" cascade;`);

    this.addSql(`drop table if exists "data_erasure_request" cascade;`);
  }

}
