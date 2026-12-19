import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { INVENTORY_MOVEMENTS_MODULE } from "../../../../modules/inventory-movements"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const alert = await service.retrieveLowStockAlert(req.params.id)

  res.json({ low_stock_alert: alert })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const alert = await service.updateLowStockAlerts({
    id: req.params.id,
    ...(req.body as any),
  })

  res.json({ low_stock_alert: alert })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  await service.deleteLowStockAlerts(req.params.id)

  res.json({ id: req.params.id, object: "low_stock_alert", deleted: true })
}
