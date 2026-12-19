import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212060522 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "gst_state_code" drop constraint if exists "gst_state_code_state_code_unique";`);
    this.addSql(`create table if not exists "gst_state_code" ("id" text not null, "state_code" text not null, "state_name" text not null, "state_tin" text not null, "is_union_territory" boolean not null default false, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "gst_state_code_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_gst_state_code_state_code_unique" ON "gst_state_code" ("state_code") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_gst_state_code_deleted_at" ON "gst_state_code" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "hsn_tax_rate" ("id" text not null, "hsn_code" text not null, "description" text null, "gst_rate_pct" integer not null, "cess_rate_pct" integer not null default 0, "price_threshold" numeric null, "rate_below_threshold" integer null, "rate_above_threshold" integer null, "effective_from" timestamptz null, "effective_to" timestamptz null, "is_active" boolean not null default true, "raw_price_threshold" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "hsn_tax_rate_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_hsn_tax_rate_deleted_at" ON "hsn_tax_rate" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "gst_state_code" cascade;`);

    this.addSql(`drop table if exists "hsn_tax_rate" cascade;`);
  }

}
