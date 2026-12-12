import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211205715 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "textile_attribute" drop constraint if exists "textile_attribute_code_unique";`);
    this.addSql(`alter table if exists "product_textile_data" drop constraint if exists "product_textile_data_product_id_attribute_code_unique";`);
    this.addSql(`create table if not exists "product_textile_data" ("id" text not null, "product_id" text not null, "attribute_code" text not null, "value_text" text null, "value_number" numeric null, "value_ids" jsonb null, "metadata" jsonb null, "raw_value_number" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "product_textile_data_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_product_textile_data_deleted_at" ON "product_textile_data" ("deleted_at") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_product_textile_data_product_id_attribute_code_unique" ON "product_textile_data" ("product_id", "attribute_code") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "textile_attribute" ("id" text not null, "name" text not null, "code" text not null, "description" text null, "type" text check ("type" in ('text', 'number', 'select', 'multi_select', 'boolean')) not null, "unit" text null, "is_filterable" boolean not null default false, "is_required" boolean not null default false, "display_order" integer not null default 0, "category_scope" jsonb null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "textile_attribute_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_textile_attribute_code_unique" ON "textile_attribute" ("code") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_textile_attribute_deleted_at" ON "textile_attribute" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "attribute_value" ("id" text not null, "value" text not null, "label" text null, "display_order" integer not null default 0, "metadata" jsonb null, "textile_attribute_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "attribute_value_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_attribute_value_textile_attribute_id" ON "attribute_value" ("textile_attribute_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_attribute_value_deleted_at" ON "attribute_value" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "attribute_value" add constraint "attribute_value_textile_attribute_id_foreign" foreign key ("textile_attribute_id") references "textile_attribute" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "attribute_value" drop constraint if exists "attribute_value_textile_attribute_id_foreign";`);

    this.addSql(`drop table if exists "product_textile_data" cascade;`);

    this.addSql(`drop table if exists "textile_attribute" cascade;`);

    this.addSql(`drop table if exists "attribute_value" cascade;`);
  }

}
