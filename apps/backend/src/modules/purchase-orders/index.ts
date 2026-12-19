import { Module } from "@medusajs/framework/utils";
import PurchaseOrdersModuleService from "./service";

export const PURCHASE_ORDERS_MODULE = "purchase_orders";

export default Module(PURCHASE_ORDERS_MODULE, {
  service: PurchaseOrdersModuleService,
});
