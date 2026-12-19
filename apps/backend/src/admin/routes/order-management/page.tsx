import { defineRouteConfig } from "@medusajs/admin-sdk"
import { ShoppingBag } from "@medusajs/icons"
import { Container, Heading, Table, Badge, Tabs, Text } from "@medusajs/ui"
import { useCartRules, useReturnRequests, useShipmentTrackings } from "../../hooks/api"

const CartRulesTab = () => {
  const { data, isLoading } = useCartRules()
  const rules = (data as any)?.cart_rules || []

  const ruleTypeLabels: Record<string, string> = {
    moq: "Min Order Qty",
    order_multiple: "Order Multiple",
    max_quantity: "Max Quantity",
    b2b_only: "B2B Only",
    wholesale_minimum: "Wholesale Min",
    fabric_cut: "Fabric Cut",
  }

  if (isLoading) return <Text>Loading...</Text>

  return (
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Rule Type</Table.HeaderCell>
          <Table.HeaderCell>Product ID</Table.HeaderCell>
          <Table.HeaderCell>Min Qty</Table.HeaderCell>
          <Table.HeaderCell>Max Qty</Table.HeaderCell>
          <Table.HeaderCell>Multiple</Table.HeaderCell>
          <Table.HeaderCell>Active</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rules.map((rule: any) => (
          <Table.Row key={rule.id}>
            <Table.Cell>
              <Badge>{ruleTypeLabels[rule.rule_type] || rule.rule_type}</Badge>
            </Table.Cell>
            <Table.Cell>
              <Text size="small">{rule.product_id || "All"}</Text>
            </Table.Cell>
            <Table.Cell>{rule.min_quantity ?? "-"}</Table.Cell>
            <Table.Cell>{rule.max_quantity ?? "-"}</Table.Cell>
            <Table.Cell>{rule.order_multiple ?? "-"}</Table.Cell>
            <Table.Cell>
              <Badge color={rule.is_active ? "green" : "grey"}>
                {rule.is_active ? "Active" : "Inactive"}
              </Badge>
            </Table.Cell>
          </Table.Row>
        ))}
        {rules.length === 0 && (
          <Table.Row>
            <Table.Cell colSpan={6}>
              <Text className="text-center py-4">No cart rules configured</Text>
            </Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  )
}

const ShipmentTrackingTab = () => {
  const { data, isLoading } = useShipmentTrackings()
  const shipments = (data as any)?.shipments || []

  const statusColors: Record<string, "green" | "orange" | "red" | "blue" | "grey"> = {
    delivered: "green",
    in_transit: "blue",
    out_for_delivery: "blue",
    shipped: "blue",
    label_created: "grey",
    exception: "red",
    failed_attempt: "orange",
    returned_to_sender: "red",
    cancelled: "red",
  }

  if (isLoading) return <Text>Loading...</Text>

  return (
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Order ID</Table.HeaderCell>
          <Table.HeaderCell>Carrier</Table.HeaderCell>
          <Table.HeaderCell>Tracking #</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
          <Table.HeaderCell>Est. Delivery</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {shipments.map((s: any) => (
          <Table.Row key={s.id}>
            <Table.Cell>
              <Text size="small">{s.order_id}</Text>
            </Table.Cell>
            <Table.Cell>{s.carrier_name}</Table.Cell>
            <Table.Cell>
              {s.tracking_url ? (
                <a
                  href={s.tracking_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 underline"
                >
                  {s.tracking_number}
                </a>
              ) : (
                s.tracking_number
              )}
            </Table.Cell>
            <Table.Cell>
              <Badge color={statusColors[s.status] || "grey"}>
                {s.status.replace(/_/g, " ")}
              </Badge>
            </Table.Cell>
            <Table.Cell>
              {s.estimated_delivery
                ? new Date(s.estimated_delivery).toLocaleDateString()
                : "-"}
            </Table.Cell>
          </Table.Row>
        ))}
        {shipments.length === 0 && (
          <Table.Row>
            <Table.Cell colSpan={5}>
              <Text className="text-center py-4">No shipments tracked</Text>
            </Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  )
}

const ReturnRequestsTab = () => {
  const { data, isLoading } = useReturnRequests()
  const returns = (data as any)?.return_requests || []

  const statusColors: Record<string, "green" | "orange" | "red" | "blue" | "grey"> = {
    requested: "orange",
    approved: "blue",
    rejected: "red",
    items_received: "blue",
    refund_initiated: "blue",
    completed: "green",
    cancelled: "grey",
  }

  if (isLoading) return <Text>Loading...</Text>

  return (
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>ID</Table.HeaderCell>
          <Table.HeaderCell>Order</Table.HeaderCell>
          <Table.HeaderCell>Type</Table.HeaderCell>
          <Table.HeaderCell>Reason</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
          <Table.HeaderCell>Refund</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {returns.map((r: any) => (
          <Table.Row key={r.id}>
            <Table.Cell>
              <Text size="small">{r.id}</Text>
            </Table.Cell>
            <Table.Cell>
              <Text size="small">{r.order_id}</Text>
            </Table.Cell>
            <Table.Cell>
              <Badge>{r.request_type}</Badge>
            </Table.Cell>
            <Table.Cell>{r.reason_category.replace(/_/g, " ")}</Table.Cell>
            <Table.Cell>
              <Badge color={statusColors[r.status] || "grey"}>
                {r.status.replace(/_/g, " ")}
              </Badge>
            </Table.Cell>
            <Table.Cell>
              {r.refund_amount
                ? `${r.currency_code.toUpperCase()} ${r.refund_amount}`
                : "-"}
            </Table.Cell>
          </Table.Row>
        ))}
        {returns.length === 0 && (
          <Table.Row>
            <Table.Cell colSpan={6}>
              <Text className="text-center py-4">No return requests</Text>
            </Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  )
}

const OrderManagementPage = () => {
  return (
    <Container>
      <Heading level="h1" className="mb-4">
        Order Management
      </Heading>
      <Tabs defaultValue="cart-rules">
        <Tabs.List>
          <Tabs.Trigger value="cart-rules">Cart Rules</Tabs.Trigger>
          <Tabs.Trigger value="shipments">Shipment Tracking</Tabs.Trigger>
          <Tabs.Trigger value="returns">Return Requests</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="cart-rules">
          <div className="mt-4">
            <CartRulesTab />
          </div>
        </Tabs.Content>
        <Tabs.Content value="shipments">
          <div className="mt-4">
            <ShipmentTrackingTab />
          </div>
        </Tabs.Content>
        <Tabs.Content value="returns">
          <div className="mt-4">
            <ReturnRequestsTab />
          </div>
        </Tabs.Content>
      </Tabs>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Order Management",
  icon: ShoppingBag,
})

export default OrderManagementPage
