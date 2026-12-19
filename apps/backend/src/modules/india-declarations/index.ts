import { Module } from "@medusajs/framework/utils";
import IndiaDeclarationsModuleService from "./service";

export const INDIA_DECLARATIONS_MODULE = "indiaDeclarations";

export default Module(INDIA_DECLARATIONS_MODULE, {
  service: IndiaDeclarationsModuleService,
});
