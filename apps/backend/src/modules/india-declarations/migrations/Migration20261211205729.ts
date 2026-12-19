import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211205729 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "india_product_declaration" drop constraint if exists "india_product_declaration_product_id_unique";`);
    this.addSql(`create table if not exists "india_product_declaration" ("id" text not null, "product_id" text not null, "packaging_type" text check ("packaging_type" in ('pre_packaged', 'sold_loose', 'cut_fabric')) not null, "mrp" numeric null, "mrp_currency" text not null default 'INR', "manufacturer_name" text null, "manufacturer_address" text null, "packer_name" text null, "packer_address" text null, "marketer_name" text null, "marketer_address" text null, "importer_name" text null, "importer_address" text null, "brand_owner" text null, "consumer_care_email" text null, "consumer_care_phone" text null, "country_of_origin" text not null default 'IN', "generic_name" text null, "net_quantity" text null, "net_quantity_unit" text null, "unit_sale_price" numeric null, "unit_sale_price_currency" text not null default 'INR', "manufacture_month" integer null, "manufacture_year" integer null, "size_declaration" text null, "metadata" jsonb null, "raw_mrp" jsonb null, "raw_unit_sale_price" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "india_product_declaration_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_india_product_declaration_product_id_unique" ON "india_product_declaration" ("product_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_india_product_declaration_deleted_at" ON "india_product_declaration" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "india_product_declaration" cascade;`);
  }

}
