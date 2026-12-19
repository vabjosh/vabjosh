import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { INVENTORY_MOVEMENTS_MODULE } from "../../../modules/inventory-movements"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.inventory_item_id) {
    filters.inventory_item_id = req.query.inventory_item_id
  }
  if (req.query.is_active !== undefined) {
    filters.is_active = req.query.is_active === "true"
  }

  const [alerts, count] = await service.listAndCountLowStockAlerts(filters, {
    order: { created_at: "DESC" },
    skip: Number(req.query.offset) || 0,
    take: Number(req.query.limit) || 50,
  })

  res.json({ low_stock_alerts: alerts, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const alert = await service.createLowStockAlerts(req.body as any)

  res.status(201).json({ low_stock_alert: alert })
}
