import { Module } from "@medusajs/framework/utils"
import DyeLotBatchModuleService from "./service"

export const DYE_LOT_BATCH_MODULE = "dye_lot_batch"

export default Module(DYE_LOT_BATCH_MODULE, {
  service: DyeLotBatchModuleService,
})
