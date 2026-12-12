import { MedusaService } from "@medusajs/framework/utils"
import { ShipmentTracking } from "./models"

class ShipmentTrackingModuleService extends MedusaService({
  ShipmentTracking,
}) {}

export default ShipmentTrackingModuleService
