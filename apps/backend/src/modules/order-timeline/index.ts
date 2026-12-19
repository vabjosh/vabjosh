import { Module } from "@medusajs/framework/utils"
import OrderTimelineModuleService from "./service"

export const ORDER_TIMELINE_MODULE = "order_timeline"

export default Module(ORDER_TIMELINE_MODULE, {
  service: OrderTimelineModuleService,
})
