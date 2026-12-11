import { Module } from "@medusajs/framework/utils";
import StoreBrandingModuleService from "./service";

export const STORE_BRANDING_MODULE = "storeBranding";

export default Module(STORE_BRANDING_MODULE, {
  service: StoreBrandingModuleService,
});
