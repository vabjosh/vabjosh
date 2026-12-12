import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211205744 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "fabric_selling_config" drop constraint if exists "fabric_selling_config_product_id_unique";`);
    this.addSql(`create table if not exists "fabric_selling_config" ("id" text not null, "product_id" text not null, "sell_by_length" boolean not null default true, "unit_of_measure" text check ("unit_of_measure" in ('metres', 'yards')) not null default 'metres', "smallest_increment" integer not null default 10, "min_cut_length" integer not null default 10, "max_cut_length" integer null, "display_unit_label" text not null default 'm', "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "fabric_selling_config_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_fabric_selling_config_product_id_unique" ON "fabric_selling_config" ("product_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_fabric_selling_config_deleted_at" ON "fabric_selling_config" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "fabric_selling_config" cascade;`);
  }

}
