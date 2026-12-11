import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211204109 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "exchange_rate" ("id" text not null, "source_currency" text not null, "target_currency" text not null, "rate" numeric not null, "inverse_rate" numeric not null, "source" text check ("source" in ('rbi', 'ecb', 'manual')) not null default 'manual', "fetched_at" timestamptz not null, "valid_from" timestamptz not null, "valid_until" timestamptz null, "is_active" boolean not null default true, "metadata" jsonb null, "raw_rate" jsonb not null, "raw_inverse_rate" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "exchange_rate_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_exchange_rate_deleted_at" ON "exchange_rate" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "rate_snapshot" ("id" text not null, "source_currency" text not null, "target_currency" text not null, "rate" numeric not null, "snapshot_at" timestamptz not null, "context_type" text check ("context_type" in ('order', 'cart', 'quote', 'invoice')) not null, "context_id" text not null, "metadata" jsonb null, "raw_rate" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "rate_snapshot_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_rate_snapshot_deleted_at" ON "rate_snapshot" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "exchange_rate" cascade;`);

    this.addSql(`drop table if exists "rate_snapshot" cascade;`);
  }

}
