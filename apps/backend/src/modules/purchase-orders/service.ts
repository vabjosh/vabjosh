import { MedusaService } from "@medusajs/framework/utils";
import { PurchaseOrder, PurchaseOrderItem } from "./models";

class PurchaseOrdersModuleService extends MedusaService({
  PurchaseOrder,
  PurchaseOrderItem,
}) {}

export default PurchaseOrdersModuleService;
