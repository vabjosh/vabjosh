import { model } from "@medusajs/framework/utils";

export const IndiaProductDeclaration = model.define("india_product_declaration", {
  id: model
    .id({ prefix: "inpdcl" })
    .primaryKey(),
  product_id: model.text().unique(),
  packaging_type: model.enum([
    "pre_packaged",
    "sold_loose",
    "cut_fabric",
  ]),
  mrp: model.bigNumber().nullable(),
  mrp_currency: model.text().default("INR"),
  manufacturer_name: model.text().nullable(),
  manufacturer_address: model.text().nullable(),
  packer_name: model.text().nullable(),
  packer_address: model.text().nullable(),
  marketer_name: model.text().nullable(),
  marketer_address: model.text().nullable(),
  importer_name: model.text().nullable(),
  importer_address: model.text().nullable(),
  brand_owner: model.text().nullable(),
  consumer_care_email: model.text().nullable(),
  consumer_care_phone: model.text().nullable(),
  country_of_origin: model.text().default("IN"),
  generic_name: model.text().nullable(),
  net_quantity: model.text().nullable(),
  net_quantity_unit: model.text().nullable(),
  unit_sale_price: model.bigNumber().nullable(),
  unit_sale_price_currency: model.text().default("INR"),
  manufacture_month: model.number().nullable(),
  manufacture_year: model.number().nullable(),
  size_declaration: model.text().nullable(),
  metadata: model.json().nullable(),
});
