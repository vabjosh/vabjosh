import { Module } from "@medusajs/framework/utils";
import PinServiceabilityModuleService from "./service";

export const PIN_SERVICEABILITY_MODULE = "pin_serviceability";

export default Module(PIN_SERVICEABILITY_MODULE, {
  service: PinServiceabilityModuleService,
});
