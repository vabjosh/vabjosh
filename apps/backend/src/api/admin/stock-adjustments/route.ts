import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import { INVENTORY_MOVEMENTS_MODULE } from "../../../modules/inventory-movements"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const inventoryService = req.scope.resolve(Modules.INVENTORY)
  const movementService = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const {
    inventory_item_id,
    stock_location_id,
    quantity,
    type,
    reason,
    lot_number,
    dye_lot_batch_id,
    notes,
    performed_by,
  } = req.body as {
    inventory_item_id: string
    stock_location_id: string
    quantity: number
    type: string
    reason?: string
    lot_number?: string
    dye_lot_batch_id?: string
    notes?: string
    performed_by?: string
  }

  let previousQuantity = 0
  try {
    const level =
      await inventoryService.retrieveInventoryLevelByItemAndLocation(
        inventory_item_id,
        stock_location_id
      )
    previousQuantity = Number(level.stocked_quantity) || 0
  } catch {
    await inventoryService.createInventoryLevels({
      inventory_item_id,
      location_id: stock_location_id,
      stocked_quantity: 0,
    })
  }

  const updatedLevel = await inventoryService.adjustInventory(
    inventory_item_id,
    stock_location_id,
    quantity
  )

  const newQuantity = Number(updatedLevel.stocked_quantity) || 0

  const movement = await movementService.createInventoryMovements({
    inventory_item_id,
    stock_location_id,
    type: type || "adjustment",
    reason,
    quantity,
    previous_quantity: previousQuantity,
    new_quantity: newQuantity,
    lot_number,
    dye_lot_batch_id,
    notes,
    performed_by,
  })

  res.status(201).json({ inventory_movement: movement })
}
