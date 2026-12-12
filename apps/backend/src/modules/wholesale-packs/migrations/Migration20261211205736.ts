import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261211205736 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "wholesale_pack" ("id" text not null, "name" text not null, "product_id" text not null, "total_units" integer not null, "pack_price" numeric null, "pack_currency" text not null default 'INR', "is_active" boolean not null default true, "metadata" jsonb null, "raw_pack_price" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "wholesale_pack_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_wholesale_pack_deleted_at" ON "wholesale_pack" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "pack_line" ("id" text not null, "variant_id" text not null, "size_label" text not null, "ratio" integer not null, "quantity" integer not null, "wholesale_pack_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "pack_line_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_pack_line_wholesale_pack_id" ON "pack_line" ("wholesale_pack_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_pack_line_deleted_at" ON "pack_line" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`alter table if exists "pack_line" add constraint "pack_line_wholesale_pack_id_foreign" foreign key ("wholesale_pack_id") references "wholesale_pack" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "pack_line" drop constraint if exists "pack_line_wholesale_pack_id_foreign";`);

    this.addSql(`drop table if exists "wholesale_pack" cascade;`);

    this.addSql(`drop table if exists "pack_line" cascade;`);
  }

}
