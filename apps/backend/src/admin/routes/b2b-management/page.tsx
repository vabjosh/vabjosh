import { defineRouteConfig } from "@medusajs/admin-sdk"
import {
  Container,
  Heading,
  Text,
  Table,
  Badge,
  Tabs,
  Button,
} from "@medusajs/ui"
import { BuildingStorefront } from "@medusajs/icons"
import {
  useBusinessVerifications,
  useCreditAccounts,
  usePurchaseOrders,
} from "../../hooks/api"

const statusColors: Record<string, "green" | "red" | "orange" | "blue" | "grey"> = {
  submitted: "blue",
  under_review: "orange",
  approved: "green",
  rejected: "red",
  suspended: "red",
  active: "green",
  draft: "grey",
  acknowledged: "blue",
  partially_fulfilled: "orange",
  fulfilled: "green",
  cancelled: "red",
}

const B2BManagementPage = () => {
  const { data: verificationsData, isLoading: verificationsLoading } =
    useBusinessVerifications({ limit: "50" })
  const { data: creditData, isLoading: creditLoading } =
    useCreditAccounts({ limit: "50" })
  const { data: poData, isLoading: poLoading } =
    usePurchaseOrders({ limit: "50" })

  const verifications = (verificationsData as any)?.verifications ?? []
  const creditAccounts = (creditData as any)?.credit_accounts ?? []
  const purchaseOrders = (poData as any)?.purchase_orders ?? []

  return (
    <Container>
      <Heading level="h1" className="mb-4">
        B2B Management
      </Heading>
      <Text className="mb-6">
        Manage business verifications, credit accounts, and purchase orders.
      </Text>

      <Tabs defaultValue="verifications">
        <Tabs.List>
          <Tabs.Trigger value="verifications">
            Verifications ({verifications.length})
          </Tabs.Trigger>
          <Tabs.Trigger value="credit">
            Credit Accounts ({creditAccounts.length})
          </Tabs.Trigger>
          <Tabs.Trigger value="orders">
            Purchase Orders ({purchaseOrders.length})
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="verifications">
          <Container className="mt-4">
            {verificationsLoading ? (
              <Text>Loading...</Text>
            ) : verifications.length === 0 ? (
              <Text>No verification requests yet.</Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>ID</Table.HeaderCell>
                    <Table.HeaderCell>Company ID</Table.HeaderCell>
                    <Table.HeaderCell>GSTIN</Table.HeaderCell>
                    <Table.HeaderCell>PAN</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                    <Table.HeaderCell>Submitted</Table.HeaderCell>
                    <Table.HeaderCell>Documents</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {verifications.map((v: any) => (
                    <Table.Row key={v.id}>
                      <Table.Cell>{v.id}</Table.Cell>
                      <Table.Cell>{v.company_id}</Table.Cell>
                      <Table.Cell>{v.gstin ?? "-"}</Table.Cell>
                      <Table.Cell>{v.pan ?? "-"}</Table.Cell>
                      <Table.Cell>
                        <Badge color={statusColors[v.status] ?? "grey"}>
                          {v.status}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        {v.submitted_at
                          ? new Date(v.submitted_at).toLocaleDateString()
                          : "-"}
                      </Table.Cell>
                      <Table.Cell>
                        {v.documents?.length ?? 0}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </Container>
        </Tabs.Content>

        <Tabs.Content value="credit">
          <Container className="mt-4">
            {creditLoading ? (
              <Text>Loading...</Text>
            ) : creditAccounts.length === 0 ? (
              <Text>No credit accounts yet.</Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>ID</Table.HeaderCell>
                    <Table.HeaderCell>Company ID</Table.HeaderCell>
                    <Table.HeaderCell>Currency</Table.HeaderCell>
                    <Table.HeaderCell>Credit Limit</Table.HeaderCell>
                    <Table.HeaderCell>Outstanding</Table.HeaderCell>
                    <Table.HeaderCell>Available</Table.HeaderCell>
                    <Table.HeaderCell>Terms</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {creditAccounts.map((a: any) => (
                    <Table.Row key={a.id}>
                      <Table.Cell>{a.id}</Table.Cell>
                      <Table.Cell>{a.company_id}</Table.Cell>
                      <Table.Cell>{a.currency_code}</Table.Cell>
                      <Table.Cell>
                        {Number(a.credit_limit).toLocaleString()}
                      </Table.Cell>
                      <Table.Cell>
                        {Number(a.balance_outstanding).toLocaleString()}
                      </Table.Cell>
                      <Table.Cell>
                        {Number(a.balance_available).toLocaleString()}
                      </Table.Cell>
                      <Table.Cell>{a.payment_terms_days} days</Table.Cell>
                      <Table.Cell>
                        <Badge color={a.is_active ? "green" : "red"}>
                          {a.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </Container>
        </Tabs.Content>

        <Tabs.Content value="orders">
          <Container className="mt-4">
            {poLoading ? (
              <Text>Loading...</Text>
            ) : purchaseOrders.length === 0 ? (
              <Text>No purchase orders yet.</Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>PO Number</Table.HeaderCell>
                    <Table.HeaderCell>Company ID</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                    <Table.HeaderCell>Currency</Table.HeaderCell>
                    <Table.HeaderCell>Total</Table.HeaderCell>
                    <Table.HeaderCell>Items</Table.HeaderCell>
                    <Table.HeaderCell>PO Date</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {purchaseOrders.map((po: any) => (
                    <Table.Row key={po.id}>
                      <Table.Cell>{po.po_number}</Table.Cell>
                      <Table.Cell>{po.company_id}</Table.Cell>
                      <Table.Cell>
                        <Badge color={statusColors[po.status] ?? "grey"}>
                          {po.status}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>{po.currency_code}</Table.Cell>
                      <Table.Cell>
                        {Number(po.total).toLocaleString()}
                      </Table.Cell>
                      <Table.Cell>{po.items?.length ?? 0}</Table.Cell>
                      <Table.Cell>
                        {po.po_date
                          ? new Date(po.po_date).toLocaleDateString()
                          : "-"}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </Container>
        </Tabs.Content>
      </Tabs>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "B2B Management",
  icon: BuildingStorefront,
})

export default B2BManagementPage
