import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import FabricSellingModule from "../modules/fabric-selling";

export default defineLink(
  ProductModule.linkable.product,
  FabricSellingModule.linkable.fabricSellingConfig
);
