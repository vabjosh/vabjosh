import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212061424 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "shipment_tracking" ("id" text not null, "order_id" text not null, "fulfilment_id" text null, "carrier_code" text not null, "carrier_name" text not null, "tracking_number" text not null, "tracking_url" text null, "status" text check ("status" in ('label_created', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'failed_attempt', 'returned_to_sender', 'exception', 'cancelled')) not null default 'label_created', "estimated_delivery" timestamptz null, "shipped_at" timestamptz null, "delivered_at" timestamptz null, "weight_grams" integer null, "dimensions_json" jsonb null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "shipment_tracking_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_shipment_tracking_deleted_at" ON "shipment_tracking" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "shipment_tracking" cascade;`);
  }

}
