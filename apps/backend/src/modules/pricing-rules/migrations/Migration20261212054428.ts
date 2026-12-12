import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212054428 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "wholesale_pricing_tier" drop constraint if exists "wholesale_pricing_tier_slug_unique";`);
    this.addSql(`create table if not exists "pricing_override" ("id" text not null, "product_id" text null, "variant_id" text null, "customer_group_id" text null, "region_id" text null, "currency_code" text not null default 'inr', "override_type" text check ("override_type" in ('sale', 'clearance', 'seasonal', 'launch', 'festival', 'bulk')) not null, "price" numeric not null, "compare_at_price" numeric null, "priority" integer not null default 0, "is_active" boolean not null default true, "starts_at" timestamptz null, "ends_at" timestamptz null, "notes" text null, "metadata" jsonb null, "raw_price" jsonb not null, "raw_compare_at_price" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "pricing_override_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_pricing_override_deleted_at" ON "pricing_override" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "volume_pricing_rule" ("id" text not null, "name" text not null, "product_id" text null, "product_category_id" text null, "customer_group_id" text null, "currency_code" text not null default 'inr', "min_quantity" integer not null default 1, "max_quantity" integer null, "discount_type" text check ("discount_type" in ('percentage', 'fixed_amount', 'fixed_price')) not null, "discount_value" numeric not null, "priority" integer not null default 0, "is_active" boolean not null default true, "starts_at" timestamptz null, "ends_at" timestamptz null, "metadata" jsonb null, "raw_discount_value" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "volume_pricing_rule_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_volume_pricing_rule_deleted_at" ON "volume_pricing_rule" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "wholesale_pricing_tier" ("id" text not null, "name" text not null, "slug" text not null, "min_order_value" numeric not null default 0, "discount_percentage" numeric not null default 0, "requires_approval" boolean not null default true, "customer_group_id" text null, "is_active" boolean not null default true, "metadata" jsonb null, "raw_min_order_value" jsonb not null default '{"value":"0","precision":20}', "raw_discount_percentage" jsonb not null default '{"value":"0","precision":20}', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "wholesale_pricing_tier_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_wholesale_pricing_tier_slug_unique" ON "wholesale_pricing_tier" ("slug") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_wholesale_pricing_tier_deleted_at" ON "wholesale_pricing_tier" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "pricing_override" cascade;`);

    this.addSql(`drop table if exists "volume_pricing_rule" cascade;`);

    this.addSql(`drop table if exists "wholesale_pricing_tier" cascade;`);
  }

}
