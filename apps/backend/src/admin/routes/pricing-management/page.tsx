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
import {
  useVolumePricingRules,
  useWholesalePricingTiers,
  usePricingOverrides,
} from "../../hooks/api"

const formatAmount = (amount: any) => {
  if (!amount) return "-"
  const val = typeof amount === "object" ? amount.value || amount : amount
  return Number(val).toLocaleString("en-IN")
}

const PricingManagementPage = () => {
  const { data: volumeData, isLoading: volumeLoading } =
    useVolumePricingRules({ limit: 50 })
  const { data: wholesaleData, isLoading: wholesaleLoading } =
    useWholesalePricingTiers({ limit: 50 })
  const { data: overrideData, isLoading: overrideLoading } =
    usePricingOverrides({ limit: 50 })

  const volumeRules = (volumeData as any)?.volume_pricing_rules ?? []
  const wholesaleTiers = (wholesaleData as any)?.wholesale_pricing_tiers ?? []
  const overrides = (overrideData as any)?.pricing_overrides ?? []

  return (
    <Container>
      <div className="flex items-center justify-between mb-6">
        <div>
          <Heading level="h1">Pricing Management</Heading>
          <Text className="text-ui-fg-subtle mt-1">
            Volume discounts, wholesale tiers, and pricing overrides
          </Text>
        </div>
      </div>

      <Tabs defaultValue="volume">
        <Tabs.List>
          <Tabs.Trigger value="volume">
            Volume Pricing ({(volumeData as any)?.count ?? 0})
          </Tabs.Trigger>
          <Tabs.Trigger value="wholesale">
            Wholesale Tiers ({(wholesaleData as any)?.count ?? 0})
          </Tabs.Trigger>
          <Tabs.Trigger value="overrides">
            Price Overrides ({(overrideData as any)?.count ?? 0})
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="volume">
          <div className="mt-4">
            {volumeLoading ? (
              <Text>Loading...</Text>
            ) : volumeRules.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No volume pricing rules configured.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Name</Table.HeaderCell>
                    <Table.HeaderCell>Qty Range</Table.HeaderCell>
                    <Table.HeaderCell>Discount</Table.HeaderCell>
                    <Table.HeaderCell>Currency</Table.HeaderCell>
                    <Table.HeaderCell>Priority</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {volumeRules.map((r: any) => (
                    <Table.Row key={r.id}>
                      <Table.Cell>{r.name}</Table.Cell>
                      <Table.Cell>
                        {r.min_quantity}
                        {r.max_quantity ? ` - ${r.max_quantity}` : "+"}
                      </Table.Cell>
                      <Table.Cell>
                        {r.discount_type === "percentage"
                          ? `${formatAmount(r.discount_value)}%`
                          : `${r.currency_code.toUpperCase()} ${formatAmount(r.discount_value)}`}
                        <Text size="xsmall" className="text-ui-fg-subtle">
                          {r.discount_type}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>{r.currency_code.toUpperCase()}</Table.Cell>
                      <Table.Cell>{r.priority}</Table.Cell>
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
          </div>
        </Tabs.Content>

        <Tabs.Content value="wholesale">
          <div className="mt-4">
            {wholesaleLoading ? (
              <Text>Loading...</Text>
            ) : wholesaleTiers.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No wholesale pricing tiers configured.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Name</Table.HeaderCell>
                    <Table.HeaderCell>Slug</Table.HeaderCell>
                    <Table.HeaderCell>Min Order Value</Table.HeaderCell>
                    <Table.HeaderCell>Discount %</Table.HeaderCell>
                    <Table.HeaderCell>Approval</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {wholesaleTiers.map((t: any) => (
                    <Table.Row key={t.id}>
                      <Table.Cell>{t.name}</Table.Cell>
                      <Table.Cell className="font-mono text-xs">
                        {t.slug}
                      </Table.Cell>
                      <Table.Cell>
                        INR {formatAmount(t.min_order_value)}
                      </Table.Cell>
                      <Table.Cell>
                        {formatAmount(t.discount_percentage)}%
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={t.requires_approval ? "orange" : "green"}>
                          {t.requires_approval ? "Required" : "Auto"}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={t.is_active ? "green" : "grey"}>
                          {t.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>

        <Tabs.Content value="overrides">
          <div className="mt-4">
            {overrideLoading ? (
              <Text>Loading...</Text>
            ) : overrides.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No pricing overrides configured.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Type</Table.HeaderCell>
                    <Table.HeaderCell>Price</Table.HeaderCell>
                    <Table.HeaderCell>Compare At</Table.HeaderCell>
                    <Table.HeaderCell>Currency</Table.HeaderCell>
                    <Table.HeaderCell>Valid</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {overrides.map((o: any) => (
                    <Table.Row key={o.id}>
                      <Table.Cell>
                        <Badge>{o.override_type}</Badge>
                      </Table.Cell>
                      <Table.Cell>
                        {o.currency_code.toUpperCase()}{" "}
                        {formatAmount(o.price)}
                      </Table.Cell>
                      <Table.Cell>
                        {o.compare_at_price
                          ? `${o.currency_code.toUpperCase()} ${formatAmount(o.compare_at_price)}`
                          : "-"}
                      </Table.Cell>
                      <Table.Cell>{o.currency_code.toUpperCase()}</Table.Cell>
                      <Table.Cell>
                        {o.starts_at || o.ends_at
                          ? `${o.starts_at ? new Date(o.starts_at).toLocaleDateString() : "..."} - ${o.ends_at ? new Date(o.ends_at).toLocaleDateString() : "..."}`
                          : "Always"}
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={o.is_active ? "green" : "grey"}>
                          {o.is_active ? "Active" : "Inactive"}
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
  label: "Pricing",
  icon: CurrencyDollar,
})

export default PricingManagementPage
