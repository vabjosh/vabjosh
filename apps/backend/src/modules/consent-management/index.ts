import { Module } from "@medusajs/framework/utils"
import ConsentManagementModuleService from "./service"

export const CONSENT_MANAGEMENT_MODULE = "consent_management"

export default Module(CONSENT_MANAGEMENT_MODULE, {
  service: ConsentManagementModuleService,
})
