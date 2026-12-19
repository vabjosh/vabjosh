import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212055502 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "credit_account" ("id" text not null, "company_id" text not null, "currency_code" text not null default 'INR', "credit_limit" numeric not null default 0, "balance_outstanding" numeric not null default 0, "balance_available" numeric not null default 0, "payment_terms_days" integer not null default 30, "tds_rate_pct" integer not null default 0, "is_active" boolean not null default true, "last_payment_at" timestamptz null, "overdue_since" timestamptz null, "raw_credit_limit" jsonb not null default '{"value":"0","precision":20}', "raw_balance_outstanding" jsonb not null default '{"value":"0","precision":20}', "raw_balance_available" jsonb not null default '{"value":"0","precision":20}', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "credit_account_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_credit_account_deleted_at" ON "credit_account" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "credit_transaction" ("id" text not null, "credit_account_id" text not null, "type" text check ("type" in ('invoice', 'payment', 'credit_note', 'debit_note', 'tds_deduction', 'write_off', 'adjustment')) not null default 'invoice', "amount" numeric not null, "currency_code" text not null default 'INR', "reference_type" text null, "reference_id" text null, "invoice_number" text null, "due_date" timestamptz null, "paid_at" timestamptz null, "notes" text null, "raw_amount" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "credit_transaction_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_credit_transaction_credit_account_id" ON "credit_transaction" ("credit_account_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_credit_transaction_deleted_at" ON "credit_transaction" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "credit_transaction" add constraint "credit_transaction_credit_account_id_foreign" foreign key ("credit_account_id") references "credit_account" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "credit_transaction" drop constraint if exists "credit_transaction_credit_account_id_foreign";`);

    this.addSql(`drop table if exists "credit_account" cascade;`);

    this.addSql(`drop table if exists "credit_transaction" cascade;`);
  }

}
