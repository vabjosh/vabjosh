import { MedusaService } from "@medusajs/framework/utils"
import { ConsentPurpose, ConsentRecord, DataErasureRequest } from "./models"

class ConsentManagementModuleService extends MedusaService({
  ConsentPurpose,
  ConsentRecord,
  DataErasureRequest,
}) {}

export default ConsentManagementModuleService
