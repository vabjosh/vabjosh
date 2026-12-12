import { Module } from "@medusajs/framework/utils"
import ReturnRequestsModuleService from "./service"

export const RETURN_REQUESTS_MODULE = "return_requests"

export default Module(RETURN_REQUESTS_MODULE, {
  service: ReturnRequestsModuleService,
})
