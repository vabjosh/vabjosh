import { defineRouteConfig } from "@medusajs/admin-sdk"
import { CreditCard } from "@medusajs/icons"
import { Container, Heading, Table, Badge, Text } from "@medusajs/ui"
import { usePaymentProviders } from "../../hooks/api"

const providerInfo: Record<
  string,
  { name: string; region: string; methods: string }
> = {
  "pp_stripe_stripe": {
    name: "Stripe",
    region: "International",
    methods: "Cards, Apple Pay, Google Pay",
  },
  "pp_razorpay_razorpay": {
    name: "Razorpay",
    region: "India",
    methods: "UPI, Cards, Net Banking, Wallets",
  },
  "pp_paypal_paypal": {
    name: "PayPal",
    region: "International",
    methods: "PayPal Balance, Cards",
  },
  "pp_cod_cod": {
    name: "Cash on Delivery",
    region: "India",
    methods: "Cash / UPI at door",
  },
  "pp_system_default": {
    name: "System Default",
    region: "Internal",
    methods: "Manual payment",
  },
}

const PaymentProvidersPage = () => {
  const { data, isLoading } = usePaymentProviders()
  const providers = (data as any)?.payment_providers || []

  if (isLoading) {
    return (
      <Container>
        <Heading level="h1">Payment Providers</Heading>
        <Text>Loading...</Text>
      </Container>
    )
  }

  return (
    <Container>
      <Heading level="h1" className="mb-4">
        Payment Providers
      </Heading>
      <Text className="mb-4">
        Configured payment providers. Enable them per region in Settings &gt;
        Regions.
      </Text>

      <Table>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell>Provider</Table.HeaderCell>
            <Table.HeaderCell>ID</Table.HeaderCell>
            <Table.HeaderCell>Region</Table.HeaderCell>
            <Table.HeaderCell>Payment Methods</Table.HeaderCell>
            <Table.HeaderCell>Status</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {providers.map((p: any) => {
            const info = providerInfo[p.id] || {
              name: p.id,
              region: "Unknown",
              methods: "-",
            }
            return (
              <Table.Row key={p.id}>
                <Table.Cell>
                  <Text className="font-medium">{info.name}</Text>
                </Table.Cell>
                <Table.Cell>
                  <Text size="small" className="font-mono">
                    {p.id}
                  </Text>
                </Table.Cell>
                <Table.Cell>{info.region}</Table.Cell>
                <Table.Cell>{info.methods}</Table.Cell>
                <Table.Cell>
                  <Badge color={p.is_enabled ? "green" : "grey"}>
                    {p.is_enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </Table.Cell>
              </Table.Row>
            )
          })}
          {providers.length === 0 && (
            <Table.Row>
              <Table.Cell colSpan={5}>
                <Text className="text-center py-4">
                  No payment providers configured
                </Text>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>

      <div className="mt-6 p-4 bg-ui-bg-subtle rounded-lg">
        <Heading level="h2" className="mb-2">
          Webhook Endpoints
        </Heading>
        <Text size="small" className="mb-2">
          Configure these webhook URLs in your payment provider dashboards:
        </Text>
        <div className="space-y-1">
          <Text size="small" className="font-mono">
            Stripe: POST /hooks/payment/stripe_stripe
          </Text>
          <Text size="small" className="font-mono">
            Razorpay: POST /hooks/payment/razorpay_razorpay
          </Text>
          <Text size="small" className="font-mono">
            PayPal: POST /hooks/payment/paypal_paypal
          </Text>
        </div>
      </div>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Payment Providers",
  icon: CreditCard,
})

export default PaymentProvidersPage
