import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { INVENTORY_MOVEMENTS_MODULE } from "../../../modules/inventory-movements"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const filters: Record<string, unknown> = {}
  if (req.query.inventory_item_id) {
    filters.inventory_item_id = req.query.inventory_item_id
  }
  if (req.query.stock_location_id) {
    filters.stock_location_id = req.query.stock_location_id
  }
  if (req.query.type) {
    filters.type = req.query.type
  }

  const [movements, count] = await service.listAndCountInventoryMovements(
    filters,
    {
      order: { created_at: "DESC" },
      skip: Number(req.query.offset) || 0,
      take: Number(req.query.limit) || 50,
    }
  )

  res.json({ inventory_movements: movements, count })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const movement = await service.createInventoryMovements(req.body as any)

  res.status(201).json({ inventory_movement: movement })
}
