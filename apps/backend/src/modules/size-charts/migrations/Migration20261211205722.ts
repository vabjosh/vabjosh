import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211205722 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "size_chart" ("id" text not null, "name" text not null, "category_id" text null, "brand" text null, "product_type" text null, "gender" text check ("gender" in ('men', 'women', 'unisex', 'kids', 'infant')) null, "measurement_unit" text check ("measurement_unit" in ('cm', 'in')) not null default 'cm', "is_active" boolean not null default true, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "size_chart_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_size_chart_deleted_at" ON "size_chart" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "size_chart_entry" ("id" text not null, "size_label" text not null, "size_system" text check ("size_system" in ('IN', 'UK', 'EU', 'US')) not null default 'IN', "chest" real null, "waist" real null, "hip" real null, "shoulder" real null, "length" real null, "sleeve" real null, "inseam" real null, "neck" real null, "custom_measurements" jsonb null, "display_order" integer not null default 0, "size_chart_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "size_chart_entry_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_size_chart_entry_size_chart_id" ON "size_chart_entry" ("size_chart_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_size_chart_entry_deleted_at" ON "size_chart_entry" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "size_chart_entry" add constraint "size_chart_entry_size_chart_id_foreign" foreign key ("size_chart_id") references "size_chart" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "size_chart_entry" drop constraint if exists "size_chart_entry_size_chart_id_foreign";`);

    this.addSql(`drop table if exists "size_chart" cascade;`);

    this.addSql(`drop table if exists "size_chart_entry" cascade;`);
  }

}
