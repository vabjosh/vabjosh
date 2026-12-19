import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212061430 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "return_request" ("id" text not null, "order_id" text not null, "customer_id" text not null, "status" text check ("status" in ('requested', 'approved', 'rejected', 'items_received', 'refund_initiated', 'completed', 'cancelled')) not null default 'requested', "request_type" text check ("request_type" in ('return', 'exchange')) not null default 'return', "reason_category" text check ("reason_category" in ('defective', 'wrong_item', 'size_mismatch', 'color_mismatch', 'quality_issue', 'not_as_described', 'changed_mind', 'late_delivery', 'other')) not null default 'other', "reason_detail" text null, "refund_method" text check ("refund_method" in ('original_payment', 'store_credit', 'bank_transfer')) not null default 'original_payment', "refund_amount" numeric null, "currency_code" text not null default 'inr', "pickup_address_json" jsonb null, "admin_notes" text null, "approved_at" timestamptz null, "received_at" timestamptz null, "refunded_at" timestamptz null, "metadata" jsonb null, "raw_refund_amount" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "return_request_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_return_request_deleted_at" ON "return_request" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "return_request_item" ("id" text not null, "return_request_id" text not null, "line_item_id" text not null, "variant_id" text null, "quantity" integer not null, "reason" text null, "condition" text check ("condition" in ('unopened', 'used', 'damaged', 'defective')) not null default 'unopened', "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "return_request_item_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_return_request_item_return_request_id" ON "return_request_item" ("return_request_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_return_request_item_deleted_at" ON "return_request_item" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "return_request_item" add constraint "return_request_item_return_request_id_foreign" foreign key ("return_request_id") references "return_request" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "return_request_item" drop constraint if exists "return_request_item_return_request_id_foreign";`);

    this.addSql(`drop table if exists "return_request" cascade;`);

    this.addSql(`drop table if exists "return_request_item" cascade;`);
  }

}
