import { model } from "@medusajs/framework/utils";
import { Invoice } from "./invoice";

export const InvoiceLineItem = model.define("invoice_line_item", {
  id: model.id({ prefix: "inli" }).primaryKey(),
  invoice: model.belongsTo(() => Invoice, { mappedBy: "line_items" }),
  line_item_id: model.text().nullable(),
  product_title: model.text(),
  variant_title: model.text().nullable(),
  sku: model.text().nullable(),
  hsn_code: model.text().nullable(),
  quantity: model.number(),
  unit_price: model.bigNumber(),
  discount_amount: model.bigNumber().default(0),
  taxable_value: model.bigNumber(),
  cgst_rate: model.number().default(0),
  cgst_amount: model.bigNumber().default(0),
  sgst_rate: model.number().default(0),
  sgst_amount: model.bigNumber().default(0),
  igst_rate: model.number().default(0),
  igst_amount: model.bigNumber().default(0),
  cess_rate: model.number().default(0),
  cess_amount: model.bigNumber().default(0),
  total: model.bigNumber(),
  metadata: model.json().nullable(),
});
