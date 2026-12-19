import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { DYE_LOT_BATCH_MODULE } from "../../../modules/dye-lot-batch"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(DYE_LOT_BATCH_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.inventory_item_id) {
    filters.inventory_item_id = req.query.inventory_item_id
  }
  if (req.query.lot_number) {
    filters.lot_number = req.query.lot_number
  }
  if (req.query.inspection_status) {
    filters.inspection_status = req.query.inspection_status
  }
  if (req.query.quality_grade) {
    filters.quality_grade = req.query.quality_grade
  }

  const [batches, count] = await service.listAndCountDyeLotBatches(filters, {
    order: { created_at: "DESC" },
    skip: Number(req.query.offset) || 0,
    take: Number(req.query.limit) || 20,
  })

  res.json({ dye_lot_batches: batches, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(DYE_LOT_BATCH_MODULE)

  const batch = await service.createDyeLotBatches(req.body as any)

  res.status(201).json({ dye_lot_batch: batch })
}
