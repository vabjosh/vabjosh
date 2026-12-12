import { MedusaService } from "@medusajs/framework/utils"
import { OrderTimelineEvent } from "./models"

class OrderTimelineModuleService extends MedusaService({
  OrderTimelineEvent,
}) {}

export default OrderTimelineModuleService
