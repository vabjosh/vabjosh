import { Module } from "@medusajs/framework/utils";
import BusinessVerificationModuleService from "./service";

export const BUSINESS_VERIFICATION_MODULE = "business_verification";

export default Module(BUSINESS_VERIFICATION_MODULE, {
  service: BusinessVerificationModuleService,
});
