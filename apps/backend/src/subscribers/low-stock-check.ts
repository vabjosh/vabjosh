import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { Modules } from "@medusajs/framework/utils"
import { INVENTORY_MOVEMENTS_MODULE } from "../modules/inventory-movements"

export default async function lowStockCheckHandler({
  event,
  container,
}: SubscriberArgs<{ id: string }>) {
  const inventoryService = container.resolve(Modules.INVENTORY)
  const movementService = container.resolve(INVENTORY_MOVEMENTS_MODULE)

  const inventoryLevelId = event.data.id
  if (!inventoryLevelId) return

  let level: any
  try {
    level = await inventoryService.retrieveInventoryLevel(inventoryLevelId)
  } catch {
    return
  }

  const availableQuantity =
    Number(level.stocked_quantity ?? 0) - Number(level.reserved_quantity ?? 0)

  const [alerts] = await movementService.listLowStockAlerts(
    {
      inventory_item_id: level.inventory_item_id,
      is_active: true,
    },
    { take: 100 }
  )

  for (const alert of alerts) {
    if (
      alert.stock_location_id &&
      alert.stock_location_id !== level.location_id
    ) {
      continue
    }

    if (availableQuantity <= alert.threshold) {
      await movementService.updateLowStockAlerts({
        id: alert.id,
        last_triggered_at: new Date(),
      })

      const logger = container.resolve("logger")
      logger.warn(
        `Low stock alert triggered: inventory_item=${level.inventory_item_id} ` +
          `location=${level.location_id} available=${availableQuantity} ` +
          `threshold=${alert.threshold}`
      )
    }
  }
}

export const config: SubscriberConfig = {
  event: ["inventory-level.updated", "inventory-level.created"],
}
