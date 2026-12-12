import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import IndiaDeclarationsModule from "../modules/india-declarations";

export default defineLink(
  ProductModule.linkable.product,
  IndiaDeclarationsModule.linkable.indiaProductDeclaration
);
