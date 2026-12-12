import { Module } from "@medusajs/framework/utils"
import CartRulesModuleService from "./service"

export const CART_RULES_MODULE = "cart_rules"

export default Module(CART_RULES_MODULE, {
  service: CartRulesModuleService,
})
