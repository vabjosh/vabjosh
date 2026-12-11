import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211204102 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "store_branding" ("id" text not null, "business_name" text not null, "store_name" text not null, "store_description" text null, "logo_url" text null, "favicon_url" text null, "primary_color" text not null default '#000000', "secondary_color" text not null default '#FFFFFF', "accent_color" text null, "font_family" text not null default 'Noto Sans', "heading_font_family" text null, "contact_email" text null, "contact_phone" text null, "support_email" text null, "support_phone" text null, "business_address" text null, "business_city" text null, "business_state" text null, "business_zip" text null, "business_country" text null, "gstin" text null, "grievance_officer_name" text null, "grievance_officer_email" text null, "grievance_officer_phone" text null, "social_facebook" text null, "social_instagram" text null, "social_twitter" text null, "social_youtube" text null, "social_linkedin" text null, "social_pinterest" text null, "default_currency_code" text not null default 'INR', "default_country_code" text not null default 'in', "default_locale" text not null default 'en', "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "store_branding_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_store_branding_deleted_at" ON "store_branding" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "store_policy" ("id" text not null, "type" text check ("type" in ('return_policy', 'shipping_policy', 'terms_and_conditions', 'privacy_policy', 'refund_policy', 'cancellation_policy', 'other')) not null, "title" text not null, "content" text not null, "is_published" boolean not null default false, "locale" text not null default 'en', "metadata" jsonb null, "store_branding_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "store_policy_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_store_policy_store_branding_id" ON "store_policy" ("store_branding_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_store_policy_deleted_at" ON "store_policy" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "store_policy" add constraint "store_policy_store_branding_id_foreign" foreign key ("store_branding_id") references "store_branding" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "store_policy" drop constraint if exists "store_policy_store_branding_id_foreign";`);

    this.addSql(`drop table if exists "store_branding" cascade;`);

    this.addSql(`drop table if exists "store_policy" cascade;`);
  }

}
