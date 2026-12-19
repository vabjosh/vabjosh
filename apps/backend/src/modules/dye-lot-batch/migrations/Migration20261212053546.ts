import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212053546 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "dye_lot_batch" ("id" text not null, "inventory_item_id" text not null, "lot_number" text not null, "dye_lot" text null, "batch_date" timestamptz null, "supplier" text null, "supplier_ref" text null, "quantity" integer not null default 0, "quantity_available" integer not null default 0, "unit" text not null default 'pcs', "color_code" text null, "color_name" text null, "shrinkage_pct" real null, "gsm_actual" real null, "width_actual" real null, "quality_grade" text check ("quality_grade" in ('A', 'B', 'C', 'rejected')) null, "inspection_status" text check ("inspection_status" in ('pending', 'passed', 'failed', 'conditional')) not null default 'pending', "notes" text null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "dye_lot_batch_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_dye_lot_batch_deleted_at" ON "dye_lot_batch" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "dye_lot_batch" cascade;`);
  }

}
