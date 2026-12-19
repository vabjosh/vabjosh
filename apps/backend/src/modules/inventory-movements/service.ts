import { MedusaService } from "@medusajs/framework/utils"
import { InventoryMovement, LowStockAlert } from "./models"

class InventoryMovementsModuleService extends MedusaService({
  InventoryMovement,
  LowStockAlert,
}) {}

export default InventoryMovementsModuleService
