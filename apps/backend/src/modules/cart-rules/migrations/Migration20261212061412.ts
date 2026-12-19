import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212061412 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "cart_rule" ("id" text not null, "product_id" text null, "variant_id" text null, "product_category_id" text null, "rule_type" text check ("rule_type" in ('moq', 'order_multiple', 'max_quantity', 'b2b_only', 'wholesale_minimum', 'fabric_cut')) not null, "min_quantity" integer null, "max_quantity" integer null, "order_multiple" integer null, "min_cut_length" integer null, "max_cut_length" integer null, "b2b_only" boolean not null default false, "wholesale_minimum_units" integer null, "error_message" text null, "is_active" boolean not null default true, "priority" integer not null default 0, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "cart_rule_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_cart_rule_deleted_at" ON "cart_rule" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "cart_rule" cascade;`);
  }

}
