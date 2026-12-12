import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules, MedusaError } from "@medusajs/framework/utils"
import { INVENTORY_MOVEMENTS_MODULE } from "../../../modules/inventory-movements"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const inventoryService = req.scope.resolve(Modules.INVENTORY)
  const movementService = req.scope.resolve(INVENTORY_MOVEMENTS_MODULE)

  const {
    inventory_item_id,
    from_location_id,
    to_location_id,
    quantity,
    reason,
    lot_number,
    dye_lot_batch_id,
    notes,
    performed_by,
  } = req.body as {
    inventory_item_id: string
    from_location_id: string
    to_location_id: string
    quantity: number
    reason?: string
    lot_number?: string
    dye_lot_batch_id?: string
    notes?: string
    performed_by?: string
  }

  if (quantity <= 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Transfer quantity must be positive"
    )
  }

  if (from_location_id === to_location_id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Source and destination locations must differ"
    )
  }

  let fromLevel: { stocked_quantity: number }
  try {
    fromLevel = await inventoryService.retrieveInventoryLevelByItemAndLocation(
      inventory_item_id,
      from_location_id
    )
  } catch {
    throw new MedusaError(
      MedusaError.Types.NOT_ALLOWED,
      "No inventory level exists at source location"
    )
  }

  const fromPrev = Number(fromLevel.stocked_quantity) || 0
  if (fromPrev < quantity) {
    throw new MedusaError(
      MedusaError.Types.NOT_ALLOWED,
      `Insufficient stock at source location. Available: ${fromPrev}`
    )
  }

  let toPrev = 0
  try {
    const toLevel =
      await inventoryService.retrieveInventoryLevelByItemAndLocation(
        inventory_item_id,
        to_location_id
      )
    toPrev = Number(toLevel.stocked_quantity) || 0
  } catch {
    await inventoryService.createInventoryLevels({
      inventory_item_id,
      location_id: to_location_id,
      stocked_quantity: 0,
    })
  }

  const updatedFrom = await inventoryService.adjustInventory(
    inventory_item_id,
    from_location_id,
    -quantity
  )
  const updatedTo = await inventoryService.adjustInventory(
    inventory_item_id,
    to_location_id,
    quantity
  )

  const fromNew = Number(updatedFrom.stocked_quantity) || 0
  const toNew = Number(updatedTo.stocked_quantity) || 0

  const [transferOut, transferIn] =
    await movementService.createInventoryMovements([
      {
        inventory_item_id,
        stock_location_id: from_location_id,
        type: "transfer_out",
        reason,
        quantity: -quantity,
        previous_quantity: fromPrev,
        new_quantity: fromNew,
        lot_number,
        dye_lot_batch_id,
        transfer_location_id: to_location_id,
        notes,
        performed_by,
      },
      {
        inventory_item_id,
        stock_location_id: to_location_id,
        type: "transfer_in",
        reason,
        quantity,
        previous_quantity: toPrev,
        new_quantity: toNew,
        lot_number,
        dye_lot_batch_id,
        transfer_location_id: from_location_id,
        notes,
        performed_by,
      },
    ])

  res.status(201).json({
    transfer: { transfer_out: transferOut, transfer_in: transferIn },
  })
}
