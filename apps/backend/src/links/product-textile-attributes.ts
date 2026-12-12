import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import TextileAttributesModule from "../modules/textile-attributes";

export default defineLink(
  ProductModule.linkable.product,
  TextileAttributesModule.linkable.productTextileData
);
