import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import SizeChartsModule from "../modules/size-charts";

export default defineLink(
  ProductModule.linkable.productCategory,
  SizeChartsModule.linkable.sizeChart
);
