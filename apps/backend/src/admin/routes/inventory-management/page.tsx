import { defineRouteConfig } from "@medusajs/admin-sdk"
import {
  Container,
  Heading,
  Text,
  Table,
  Badge,
  Tabs,
} from "@medusajs/ui"
import { BuildingStorefront } from "@medusajs/icons"
import {
  useInventoryMovements,
  useDyeLotBatches,
  useLowStockAlerts,
} from "../../hooks/api"

const InventoryManagementPage = () => {
  const { data: movementsData, isLoading: movementsLoading } =
    useInventoryMovements({ limit: 50 })
  const { data: batchesData, isLoading: batchesLoading } = useDyeLotBatches({
    limit: 50,
  })
  const { data: alertsData, isLoading: alertsLoading } = useLowStockAlerts({
    is_active: "true",
    limit: 50,
  })

  const movements = (movementsData as any)?.inventory_movements ?? []
  const batches = (batchesData as any)?.dye_lot_batches ?? []
  const alerts = (alertsData as any)?.low_stock_alerts ?? []

  return (
    <Container>
      <div className="flex items-center justify-between mb-6">
        <div>
          <Heading level="h1">Inventory Management</Heading>
          <Text className="text-ui-fg-subtle mt-1">
            Track stock movements, dye lots, and low-stock alerts
          </Text>
        </div>
      </div>

      <Tabs defaultValue="movements">
        <Tabs.List>
          <Tabs.Trigger value="movements">
            Stock Movements ({(movementsData as any)?.count ?? 0})
          </Tabs.Trigger>
          <Tabs.Trigger value="batches">
            Dye Lot / Batches ({(batchesData as any)?.count ?? 0})
          </Tabs.Trigger>
          <Tabs.Trigger value="alerts">
            Low Stock Alerts ({alerts.length})
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="movements">
          <div className="mt-4">
            {movementsLoading ? (
              <Text>Loading movements...</Text>
            ) : movements.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No stock movements recorded yet.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Type</Table.HeaderCell>
                    <Table.HeaderCell>Quantity</Table.HeaderCell>
                    <Table.HeaderCell>Previous</Table.HeaderCell>
                    <Table.HeaderCell>New</Table.HeaderCell>
                    <Table.HeaderCell>Reason</Table.HeaderCell>
                    <Table.HeaderCell>Lot #</Table.HeaderCell>
                    <Table.HeaderCell>Performed By</Table.HeaderCell>
                    <Table.HeaderCell>Date</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {movements.map((m: any) => (
                    <Table.Row key={m.id}>
                      <Table.Cell>
                        <Badge
                          color={
                            m.type === "receipt" || m.type === "transfer_in"
                              ? "green"
                              : m.type === "damage" || m.type === "write_off"
                                ? "red"
                                : "grey"
                          }
                        >
                          {m.type}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <span
                          className={
                            m.quantity > 0
                              ? "text-ui-fg-positive"
                              : "text-ui-fg-error"
                          }
                        >
                          {m.quantity > 0 ? "+" : ""}
                          {m.quantity}
                        </span>
                      </Table.Cell>
                      <Table.Cell>{m.previous_quantity}</Table.Cell>
                      <Table.Cell>{m.new_quantity}</Table.Cell>
                      <Table.Cell>{m.reason || "-"}</Table.Cell>
                      <Table.Cell>{m.lot_number || "-"}</Table.Cell>
                      <Table.Cell>{m.performed_by || "-"}</Table.Cell>
                      <Table.Cell>
                        {new Date(m.created_at).toLocaleDateString()}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>

        <Tabs.Content value="batches">
          <div className="mt-4">
            {batchesLoading ? (
              <Text>Loading batches...</Text>
            ) : batches.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No dye lot batches recorded yet.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Lot #</Table.HeaderCell>
                    <Table.HeaderCell>Dye Lot</Table.HeaderCell>
                    <Table.HeaderCell>Supplier</Table.HeaderCell>
                    <Table.HeaderCell>Qty / Available</Table.HeaderCell>
                    <Table.HeaderCell>Color</Table.HeaderCell>
                    <Table.HeaderCell>Grade</Table.HeaderCell>
                    <Table.HeaderCell>Inspection</Table.HeaderCell>
                    <Table.HeaderCell>Batch Date</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {batches.map((b: any) => (
                    <Table.Row key={b.id}>
                      <Table.Cell className="font-mono">
                        {b.lot_number}
                      </Table.Cell>
                      <Table.Cell>{b.dye_lot || "-"}</Table.Cell>
                      <Table.Cell>{b.supplier || "-"}</Table.Cell>
                      <Table.Cell>
                        {b.quantity} / {b.quantity_available} {b.unit}
                      </Table.Cell>
                      <Table.Cell>
                        {b.color_name
                          ? `${b.color_name}${b.color_code ? ` (${b.color_code})` : ""}`
                          : "-"}
                      </Table.Cell>
                      <Table.Cell>
                        {b.quality_grade ? (
                          <Badge
                            color={
                              b.quality_grade === "A"
                                ? "green"
                                : b.quality_grade === "rejected"
                                  ? "red"
                                  : "orange"
                            }
                          >
                            Grade {b.quality_grade}
                          </Badge>
                        ) : (
                          "-"
                        )}
                      </Table.Cell>
                      <Table.Cell>
                        <Badge
                          color={
                            b.inspection_status === "passed"
                              ? "green"
                              : b.inspection_status === "failed"
                                ? "red"
                                : "grey"
                          }
                        >
                          {b.inspection_status}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        {b.batch_date
                          ? new Date(b.batch_date).toLocaleDateString()
                          : "-"}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>

        <Tabs.Content value="alerts">
          <div className="mt-4">
            {alertsLoading ? (
              <Text>Loading alerts...</Text>
            ) : alerts.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No active low-stock alerts configured.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Inventory Item</Table.HeaderCell>
                    <Table.HeaderCell>Location</Table.HeaderCell>
                    <Table.HeaderCell>Threshold</Table.HeaderCell>
                    <Table.HeaderCell>Last Triggered</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {alerts.map((a: any) => (
                    <Table.Row key={a.id}>
                      <Table.Cell className="font-mono text-xs">
                        {a.inventory_item_id}
                      </Table.Cell>
                      <Table.Cell className="font-mono text-xs">
                        {a.stock_location_id || "All locations"}
                      </Table.Cell>
                      <Table.Cell>{a.threshold}</Table.Cell>
                      <Table.Cell>
                        {a.last_triggered_at
                          ? new Date(a.last_triggered_at).toLocaleString()
                          : "Never"}
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={a.is_active ? "green" : "grey"}>
                          {a.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>
      </Tabs>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Inventory",
  icon: BuildingStorefront,
})

export default InventoryManagementPage
