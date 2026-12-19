import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import WholesalePacksModule from "../modules/wholesale-packs";

export default defineLink(
  ProductModule.linkable.product,
  WholesalePacksModule.linkable.wholesalePack
);
