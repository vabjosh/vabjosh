import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { DYE_LOT_BATCH_MODULE } from "../../../../modules/dye-lot-batch"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(DYE_LOT_BATCH_MODULE)

  const batch = await service.retrieveDyeLotBatch(req.params.id)

  res.json({ dye_lot_batch: batch })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(DYE_LOT_BATCH_MODULE)

  const batch = await service.updateDyeLotBatches({
    id: req.params.id,
    ...(req.body as any),
  })

  res.json({ dye_lot_batch: batch })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(DYE_LOT_BATCH_MODULE)

  await service.deleteDyeLotBatches(req.params.id)

  res.json({ id: req.params.id, object: "dye_lot_batch", deleted: true })
}
