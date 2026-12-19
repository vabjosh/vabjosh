import { Module } from "@medusajs/framework/utils";
import WholesalePackModuleService from "./service";

export const WHOLESALE_PACKS_MODULE = "wholesalePacks";

export default Module(WHOLESALE_PACKS_MODULE, {
  service: WholesalePackModuleService,
});
