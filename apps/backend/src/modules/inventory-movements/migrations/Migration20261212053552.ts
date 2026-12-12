import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212053552 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "inventory_movement" ("id" text not null, "inventory_item_id" text not null, "stock_location_id" text not null, "type" text check ("type" in ('adjustment', 'transfer_in', 'transfer_out', 'receipt', 'return', 'damage', 'write_off', 'count', 'reservation', 'release')) not null, "reason" text null, "reference_type" text null, "reference_id" text null, "quantity" integer not null, "previous_quantity" integer not null default 0, "new_quantity" integer not null default 0, "lot_number" text null, "dye_lot_batch_id" text null, "transfer_location_id" text null, "performed_by" text null, "notes" text null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "inventory_movement_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_inventory_movement_deleted_at" ON "inventory_movement" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "low_stock_alert" ("id" text not null, "inventory_item_id" text not null, "stock_location_id" text null, "threshold" integer not null default 10, "is_active" boolean not null default true, "last_triggered_at" timestamptz null, "notify_emails" jsonb null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "low_stock_alert_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_low_stock_alert_deleted_at" ON "low_stock_alert" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "inventory_movement" cascade;`);

    this.addSql(`drop table if exists "low_stock_alert" cascade;`);
  }

}
