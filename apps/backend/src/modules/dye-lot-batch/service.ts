import { MedusaService } from "@medusajs/framework/utils"
import { DyeLotBatch } from "./models"

class DyeLotBatchModuleService extends MedusaService({
  DyeLotBatch,
}) {}

export default DyeLotBatchModuleService
