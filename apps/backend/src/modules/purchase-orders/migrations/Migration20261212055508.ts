import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212055508 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "purchase_order" drop constraint if exists "purchase_order_po_number_unique";`);
    this.addSql(`create table if not exists "purchase_order" ("id" text not null, "po_number" text not null, "company_id" text not null, "customer_id" text not null, "order_id" text null, "quote_id" text null, "status" text check ("status" in ('draft', 'submitted', 'acknowledged', 'partially_fulfilled', 'fulfilled', 'cancelled')) not null default 'draft', "currency_code" text not null default 'INR', "subtotal" numeric not null default 0, "tax_total" numeric not null default 0, "total" numeric not null default 0, "po_date" timestamptz null, "expected_delivery_date" timestamptz null, "delivery_address" jsonb null, "billing_address" jsonb null, "po_file_url" text null, "notes" text null, "raw_subtotal" jsonb not null default '{"value":"0","precision":20}', "raw_tax_total" jsonb not null default '{"value":"0","precision":20}', "raw_total" jsonb not null default '{"value":"0","precision":20}', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "purchase_order_pkey" primary key ("id"));`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_purchase_order_po_number_unique" ON "purchase_order" ("po_number") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_purchase_order_deleted_at" ON "purchase_order" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "purchase_order_item" ("id" text not null, "purchase_order_id" text not null, "product_id" text null, "variant_id" text null, "sku" text null, "title" text not null, "quantity" integer not null, "unit_price" numeric not null, "tax_amount" numeric not null default 0, "total" numeric not null, "metadata" jsonb null, "raw_unit_price" jsonb not null, "raw_tax_amount" jsonb not null default '{"value":"0","precision":20}', "raw_total" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "purchase_order_item_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_purchase_order_item_purchase_order_id" ON "purchase_order_item" ("purchase_order_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_purchase_order_item_deleted_at" ON "purchase_order_item" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "purchase_order_item" add constraint "purchase_order_item_purchase_order_id_foreign" foreign key ("purchase_order_id") references "purchase_order" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "purchase_order_item" drop constraint if exists "purchase_order_item_purchase_order_id_foreign";`);

    this.addSql(`drop table if exists "purchase_order" cascade;`);

    this.addSql(`drop table if exists "purchase_order_item" cascade;`);
  }

}
