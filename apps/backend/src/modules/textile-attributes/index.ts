import { Module } from "@medusajs/framework/utils";
import TextileAttributeModuleService from "./service";

export const TEXTILE_ATTRIBUTES_MODULE = "textileAttributes";

export default Module(TEXTILE_ATTRIBUTES_MODULE, {
  service: TextileAttributeModuleService,
});
