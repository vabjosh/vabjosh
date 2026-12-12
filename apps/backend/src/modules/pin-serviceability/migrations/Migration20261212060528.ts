import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212060528 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "pin_serviceability" ("id" text not null, "pincode" text not null, "city" text null, "district" text null, "state" text null, "state_code" text null, "is_serviceable" boolean not null default true, "cod_available" boolean not null default false, "cod_limit" numeric not null default 0, "prepaid_available" boolean not null default true, "estimated_delivery_days" integer null, "zone" text null, "is_metro" boolean not null default false, "courier_partners" jsonb null, "raw_cod_limit" jsonb not null default '{"value":"0","precision":20}', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "pin_serviceability_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_pin_serviceability_deleted_at" ON "pin_serviceability" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "pin_serviceability" cascade;`);
  }

}
