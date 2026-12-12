import { Module } from "@medusajs/framework/utils";
import IndiaTaxModuleService from "./service";

export const INDIA_TAX_MODULE = "india_tax";

export default Module(INDIA_TAX_MODULE, {
  service: IndiaTaxModuleService,
});
