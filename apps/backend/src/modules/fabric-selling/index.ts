import { Module } from "@medusajs/framework/utils";
import FabricSellingModuleService from "./service";

export const FABRIC_SELLING_MODULE = "fabricSelling";

export default Module(FABRIC_SELLING_MODULE, {
  service: FabricSellingModuleService,
});
