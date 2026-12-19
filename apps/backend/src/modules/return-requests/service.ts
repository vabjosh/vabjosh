import { MedusaService } from "@medusajs/framework/utils"
import { ReturnRequest } from "./models/return-request"
import { ReturnRequestItem } from "./models/return-request-item"

class ReturnRequestsModuleService extends MedusaService({
  ReturnRequest,
  ReturnRequestItem,
}) {}

export default ReturnRequestsModuleService
