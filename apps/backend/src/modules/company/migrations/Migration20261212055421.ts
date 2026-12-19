import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261212055421 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "company" add column if not exists "gstin" text null;`);
    this.addSql(`alter table if exists "company" add column if not exists "pan" text null;`);
    this.addSql(`alter table if exists "company" add column if not exists "tax_id" text null;`);
    this.addSql(`alter table if exists "company" add column if not exists "business_type" text check ("business_type" in ('sole_proprietorship', 'partnership', 'llp', 'pvt_ltd', 'ltd', 'opc', 'trust', 'other')) not null default 'other';`);
    this.addSql(`alter table if exists "company" add column if not exists "verification_status" text check ("verification_status" in ('unverified', 'pending', 'verified', 'rejected', 'suspended')) not null default 'unverified';`);
    this.addSql(`alter table if exists "company" add column if not exists "wholesale_tier_id" text null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "company" drop column if exists "gstin";`);
    this.addSql(`alter table if exists "company" drop column if exists "pan";`);
    this.addSql(`alter table if exists "company" drop column if exists "tax_id";`);
    this.addSql(`alter table if exists "company" drop column if exists "business_type";`);
    this.addSql(`alter table if exists "company" drop column if exists "verification_status";`);
    this.addSql(`alter table if exists "company" drop column if exists "wholesale_tier_id";`);
  }

}
