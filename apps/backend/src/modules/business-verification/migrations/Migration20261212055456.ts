import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212055456 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "business_verification" ("id" text not null, "company_id" text not null, "status" text check ("status" in ('submitted', 'under_review', 'approved', 'rejected', 'suspended')) not null default 'submitted', "gstin" text null, "pan" text null, "business_name_on_gst" text null, "gst_status" text check ("gst_status" in ('not_checked', 'valid', 'invalid', 'cancelled', 'suspended')) not null default 'not_checked', "reviewer_id" text null, "reviewer_notes" text null, "reviewed_at" timestamptz null, "submitted_at" timestamptz null, "rejection_reason" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "business_verification_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_business_verification_deleted_at" ON "business_verification" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "verification_document" ("id" text not null, "business_verification_id" text not null, "document_type" text check ("document_type" in ('gstin_certificate', 'pan_card', 'incorporation_certificate', 'address_proof', 'bank_statement', 'cancelled_cheque', 'msme_certificate', 'import_export_code', 'other')) not null default 'other', "file_url" text not null, "file_name" text null, "file_size" integer null, "mime_type" text null, "upload_notes" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "verification_document_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_verification_document_business_verification_id" ON "verification_document" ("business_verification_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_verification_document_deleted_at" ON "verification_document" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "verification_document" add constraint "verification_document_business_verification_id_foreign" foreign key ("business_verification_id") references "business_verification" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "verification_document" drop constraint if exists "verification_document_business_verification_id_foreign";`);

    this.addSql(`drop table if exists "business_verification" cascade;`);

    this.addSql(`drop table if exists "verification_document" cascade;`);
  }

}
