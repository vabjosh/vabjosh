import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212130459 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "invoice" ("id" text not null, "invoice_number" text not null, "invoice_type" text check ("invoice_type" in ('tax_invoice', 'proforma', 'credit_note', 'debit_note')) not null default 'tax_invoice', "status" text check ("status" in ('draft', 'issued', 'sent', 'partially_paid', 'paid', 'overdue', 'cancelled', 'void')) not null default 'draft', "order_id" text null, "company_id" text null, "customer_id" text null, "currency_code" text not null default 'INR', "subtotal" numeric not null default 0, "discount_total" numeric not null default 0, "shipping_total" numeric not null default 0, "tax_total" numeric not null default 0, "cgst_total" numeric not null default 0, "sgst_total" numeric not null default 0, "igst_total" numeric not null default 0, "cess_total" numeric not null default 0, "grand_total" numeric not null default 0, "amount_paid" numeric not null default 0, "amount_due" numeric not null default 0, "seller_gstin" text null, "seller_state_code" text null, "seller_name" text null, "seller_address" text null, "buyer_gstin" text null, "buyer_state_code" text null, "buyer_name" text null, "buyer_address" text null, "place_of_supply" text null, "is_inter_state" boolean not null default false, "hsn_summary" jsonb null, "irn" text null, "irn_generated_at" timestamptz null, "ack_number" text null, "qr_code" text null, "e_way_bill_number" text null, "issue_date" timestamptz not null, "due_date" timestamptz null, "paid_at" timestamptz null, "cancelled_at" timestamptz null, "notes" text null, "original_invoice_id" text null, "metadata" jsonb null, "raw_subtotal" jsonb not null default '{"value":"0","precision":20}', "raw_discount_total" jsonb not null default '{"value":"0","precision":20}', "raw_shipping_total" jsonb not null default '{"value":"0","precision":20}', "raw_tax_total" jsonb not null default '{"value":"0","precision":20}', "raw_cgst_total" jsonb not null default '{"value":"0","precision":20}', "raw_sgst_total" jsonb not null default '{"value":"0","precision":20}', "raw_igst_total" jsonb not null default '{"value":"0","precision":20}', "raw_cess_total" jsonb not null default '{"value":"0","precision":20}', "raw_grand_total" jsonb not null default '{"value":"0","precision":20}', "raw_amount_paid" jsonb not null default '{"value":"0","precision":20}', "raw_amount_due" jsonb not null default '{"value":"0","precision":20}', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "invoice_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_invoice_deleted_at" ON "invoice" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "invoice_line_item" ("id" text not null, "invoice_id" text not null, "line_item_id" text null, "product_title" text not null, "variant_title" text null, "sku" text null, "hsn_code" text null, "quantity" integer not null, "unit_price" numeric not null, "discount_amount" numeric not null default 0, "taxable_value" numeric not null, "cgst_rate" integer not null default 0, "cgst_amount" numeric not null default 0, "sgst_rate" integer not null default 0, "sgst_amount" numeric not null default 0, "igst_rate" integer not null default 0, "igst_amount" numeric not null default 0, "cess_rate" integer not null default 0, "cess_amount" numeric not null default 0, "total" numeric not null, "metadata" jsonb null, "raw_unit_price" jsonb not null, "raw_discount_amount" jsonb not null default '{"value":"0","precision":20}', "raw_taxable_value" jsonb not null, "raw_cgst_amount" jsonb not null default '{"value":"0","precision":20}', "raw_sgst_amount" jsonb not null default '{"value":"0","precision":20}', "raw_igst_amount" jsonb not null default '{"value":"0","precision":20}', "raw_cess_amount" jsonb not null default '{"value":"0","precision":20}', "raw_total" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "invoice_line_item_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_invoice_line_item_invoice_id" ON "invoice_line_item" ("invoice_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_invoice_line_item_deleted_at" ON "invoice_line_item" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "invoice_sequence" ("id" text not null, "financial_year" text not null, "prefix" text not null default 'INV', "last_number" integer not null default 0, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "invoice_sequence_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_invoice_sequence_deleted_at" ON "invoice_sequence" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "invoice_line_item" add constraint "invoice_line_item_invoice_id_foreign" foreign key ("invoice_id") references "invoice" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "invoice_line_item" drop constraint if exists "invoice_line_item_invoice_id_foreign";`);

    this.addSql(`drop table if exists "invoice" cascade;`);

    this.addSql(`drop table if exists "invoice_line_item" cascade;`);

    this.addSql(`drop table if exists "invoice_sequence" cascade;`);
  }

}
