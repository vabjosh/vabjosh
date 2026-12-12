import { defineRouteConfig } from "@medusajs/admin-sdk"
import {
  Container,
  Heading,
  Text,
  Table,
  Badge,
  Tabs,
} from "@medusajs/ui"
import { CurrencyDollar } from "@medusajs/icons"
import { useHsnRates, usePinServiceability } from "../../hooks/api"

const TaxShippingPage = () => {
  const { data: hsnData, isLoading: hsnLoading } = useHsnRates({
    limit: "100",
  })
  const { data: pinData, isLoading: pinLoading } = usePinServiceability({
    limit: "50",
  })

  const hsnRates = (hsnData as any)?.hsn_rates ?? []
  const pincodes = (pinData as any)?.pincodes ?? []

  return (
    <Container>
      <Heading level="h1" className="mb-4">
        Tax & Shipping Configuration
      </Heading>
      <Text className="mb-6">
        Manage India GST HSN rates and PIN code serviceability.
      </Text>

      <Tabs defaultValue="hsn">
        <Tabs.List>
          <Tabs.Trigger value="hsn">
            HSN Tax Rates ({hsnRates.length})
          </Tabs.Trigger>
          <Tabs.Trigger value="pincodes">
            PIN Serviceability ({pincodes.length})
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="hsn">
          <Container className="mt-4">
            {hsnLoading ? (
              <Text>Loading...</Text>
            ) : hsnRates.length === 0 ? (
              <Text>No HSN rates configured. Run the seed script.</Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>HSN Code</Table.HeaderCell>
                    <Table.HeaderCell>Description</Table.HeaderCell>
                    <Table.HeaderCell>GST Rate</Table.HeaderCell>
                    <Table.HeaderCell>Cess</Table.HeaderCell>
                    <Table.HeaderCell>Price Threshold</Table.HeaderCell>
                    <Table.HeaderCell>Below/Above</Table.HeaderCell>
                    <Table.HeaderCell>Active</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {hsnRates.map((r: any) => (
                    <Table.Row key={r.id}>
                      <Table.Cell className="font-mono">{r.hsn_code}</Table.Cell>
                      <Table.Cell>{r.description ?? "-"}</Table.Cell>
                      <Table.Cell>{r.gst_rate_pct}%</Table.Cell>
                      <Table.Cell>{r.cess_rate_pct > 0 ? `${r.cess_rate_pct}%` : "-"}</Table.Cell>
                      <Table.Cell>
                        {r.price_threshold ? `₹${Number(r.price_threshold).toLocaleString()}` : "-"}
                      </Table.Cell>
                      <Table.Cell>
                        {r.rate_below_threshold !== null
                          ? `${r.rate_below_threshold}% / ${r.rate_above_threshold}%`
                          : "-"}
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={r.is_active ? "green" : "grey"}>
                          {r.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </Container>
        </Tabs.Content>

        <Tabs.Content value="pincodes">
          <Container className="mt-4">
            {pinLoading ? (
              <Text>Loading...</Text>
            ) : pincodes.length === 0 ? (
              <Text>No pincodes configured. Run the seed script.</Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Pincode</Table.HeaderCell>
                    <Table.HeaderCell>City</Table.HeaderCell>
                    <Table.HeaderCell>State</Table.HeaderCell>
                    <Table.HeaderCell>Zone</Table.HeaderCell>
                    <Table.HeaderCell>Serviceable</Table.HeaderCell>
                    <Table.HeaderCell>COD</Table.HeaderCell>
                    <Table.HeaderCell>COD Limit</Table.HeaderCell>
                    <Table.HeaderCell>Est. Days</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {pincodes.map((p: any) => (
                    <Table.Row key={p.id}>
                      <Table.Cell className="font-mono">{p.pincode}</Table.Cell>
                      <Table.Cell>{p.city ?? "-"}</Table.Cell>
                      <Table.Cell>{p.state ?? "-"}</Table.Cell>
                      <Table.Cell>{p.zone ?? "-"}</Table.Cell>
                      <Table.Cell>
                        <Badge color={p.is_serviceable ? "green" : "red"}>
                          {p.is_serviceable ? "Yes" : "No"}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={p.cod_available ? "green" : "grey"}>
                          {p.cod_available ? "Yes" : "No"}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        {p.cod_available ? `₹${Number(p.cod_limit).toLocaleString()}` : "-"}
                      </Table.Cell>
                      <Table.Cell>
                        {p.estimated_delivery_days ?? "-"}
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
  label: "Tax & Shipping",
  icon: CurrencyDollar,
})

export default TaxShippingPage
