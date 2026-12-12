import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212061418 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "order_timeline_event" ("id" text not null, "order_id" text not null, "event_type" text check ("event_type" in ('order_placed', 'payment_captured', 'payment_failed', 'payment_refunded', 'order_confirmed', 'order_cancelled', 'order_edited', 'fulfilment_created', 'fulfilment_shipped', 'fulfilment_delivered', 'fulfilment_cancelled', 'return_requested', 'return_received', 'return_completed', 'exchange_requested', 'exchange_completed', 'note_added', 'approval_requested', 'approval_approved', 'approval_rejected', 'credit_charged', 'credit_payment_received', 'status_changed')) not null, "title" text not null, "description" text null, "actor_id" text null, "actor_type" text check ("actor_type" in ('customer', 'admin', 'system')) not null default 'system', "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "order_timeline_event_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_order_timeline_event_deleted_at" ON "order_timeline_event" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "order_timeline_event" cascade;`);
  }

}
