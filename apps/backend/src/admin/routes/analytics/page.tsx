import { defineRouteConfig } from "@medusajs/admin-sdk";
import { ChartBar } from "@medusajs/icons";
import {
  Container,
  Heading,
  Text,
  Badge,
  Tabs,
  Table,
} from "@medusajs/ui";
import { useDashboard, useSalesAnalytics, useGstSummary } from "../../hooks/api";

const StatCard = ({
  label,
  value,
  subtitle,
}: {
  label: string;
  value: string | number;
  subtitle?: string;
}) => (
  <Container>
    <Text className="text-ui-fg-subtle text-sm">{label}</Text>
    <Text className="text-2xl font-semibold mt-1">{value}</Text>
    {subtitle && (
      <Text className="text-ui-fg-muted text-xs mt-1">{subtitle}</Text>
    )}
  </Container>
);

const AnalyticsPage = () => {
  const { data: dashData, isLoading: loadingDash } = useDashboard();
  const { data: salesData, isLoading: loadingSales } = useSalesAnalytics({
    period: "30d",
  });
  const { data: gstData, isLoading: loadingGst } = useGstSummary();

  const dash = (dashData as any)?.dashboard;
  const sales = (salesData as any)?.sales;
  const gst = (gstData as any)?.gst_summary;

  return (
    <Container>
      <Heading level="h1" className="mb-6">
        Analytics Dashboard
      </Heading>

      <Tabs defaultValue="overview">
        <Tabs.List>
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="sales">Sales</Tabs.Trigger>
          <Tabs.Trigger value="gst">GST Summary</Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="overview">
          {loadingDash ? (
            <Text className="mt-4">Loading dashboard...</Text>
          ) : !dash ? (
            <Text className="mt-4 text-ui-fg-subtle">
              Dashboard data unavailable.
            </Text>
          ) : (
            <div className="mt-4">
              <div className="grid grid-cols-4 gap-4 mb-6">
                <StatCard
                  label="Total Orders"
                  value={dash.overview.total_orders.toLocaleString()}
                />
                <StatCard
                  label="Total Customers"
                  value={dash.overview.total_customers.toLocaleString()}
                />
                <StatCard
                  label="Total Products"
                  value={dash.overview.total_products.toLocaleString()}
                />
                <StatCard
                  label="Total Invoices"
                  value={dash.overview.total_invoices.toLocaleString()}
                />
              </div>

              <Heading level="h2" className="mb-3">
                Last 30 Days
              </Heading>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <StatCard
                  label="Orders"
                  value={dash.last_30_days.orders}
                />
                <StatCard
                  label="Revenue"
                  value={`INR ${Number(dash.last_30_days.revenue).toLocaleString()}`}
                />
                <StatCard
                  label="Returns"
                  value={dash.last_30_days.returns}
                />
              </div>

              <Heading level="h2" className="mb-3">
                Credit Accounts
              </Heading>
              <div className="grid grid-cols-3 gap-4">
                <StatCard
                  label="Active Accounts"
                  value={dash.credit.active_accounts}
                />
                <StatCard
                  label="Total Outstanding"
                  value={`INR ${Number(dash.credit.total_outstanding).toLocaleString()}`}
                />
                <StatCard
                  label="Overdue Accounts"
                  value={dash.credit.overdue_accounts}
                  subtitle={
                    dash.credit.overdue_accounts > 0
                      ? "Action required"
                      : "All current"
                  }
                />
              </div>
            </div>
          )}
        </Tabs.Content>

        <Tabs.Content value="sales">
          <div className="mt-4">
            {loadingSales ? (
              <Text>Loading sales data...</Text>
            ) : !sales ? (
              <Text className="text-ui-fg-subtle">
                No sales data available.
              </Text>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <StatCard
                    label="Total Orders"
                    value={sales.total_orders}
                    subtitle={`Last ${sales.period}`}
                  />
                  <StatCard
                    label="Total Revenue"
                    value={`${sales.currency_code.toUpperCase()} ${Number(sales.total_revenue).toLocaleString()}`}
                  />
                  <StatCard
                    label="Avg Order Value"
                    value={`${sales.currency_code.toUpperCase()} ${Number(sales.average_order_value).toLocaleString()}`}
                  />
                </div>

                {sales.daily.length > 0 && (
                  <>
                    <Heading level="h2" className="mb-3">
                      Daily Breakdown
                    </Heading>
                    <Table>
                      <Table.Header>
                        <Table.Row>
                          <Table.HeaderCell>Date</Table.HeaderCell>
                          <Table.HeaderCell>Orders</Table.HeaderCell>
                          <Table.HeaderCell>Revenue</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body>
                        {sales.daily.slice(-10).map((day: any) => (
                          <Table.Row key={day.date}>
                            <Table.Cell>{day.date}</Table.Cell>
                            <Table.Cell>{day.count}</Table.Cell>
                            <Table.Cell className="font-mono">
                              {Number(day.revenue).toLocaleString()}
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                  </>
                )}
              </>
            )}
          </div>
        </Tabs.Content>

        <Tabs.Content value="gst">
          <div className="mt-4">
            {loadingGst ? (
              <Text>Loading GST summary...</Text>
            ) : !gst ? (
              <Text className="text-ui-fg-subtle">No GST data available.</Text>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <StatCard
                    label="Invoices"
                    value={gst.invoice_count}
                    subtitle={`${gst.period.month}/${gst.period.year}`}
                  />
                  <StatCard
                    label="Total Taxable Value"
                    value={`INR ${Number(gst.totals.taxable_value).toLocaleString()}`}
                  />
                  <StatCard
                    label="Total Tax"
                    value={`INR ${(
                      Number(gst.totals.cgst) +
                      Number(gst.totals.sgst) +
                      Number(gst.totals.igst)
                    ).toLocaleString()}`}
                  />
                </div>

                <div className="grid grid-cols-4 gap-4 mb-6">
                  <StatCard label="CGST" value={`INR ${Number(gst.totals.cgst).toLocaleString()}`} />
                  <StatCard label="SGST" value={`INR ${Number(gst.totals.sgst).toLocaleString()}`} />
                  <StatCard label="IGST" value={`INR ${Number(gst.totals.igst).toLocaleString()}`} />
                  <StatCard label="Cess" value={`INR ${Number(gst.totals.cess).toLocaleString()}`} />
                </div>

                {gst.hsn_breakdown.length > 0 && (
                  <>
                    <Heading level="h2" className="mb-3">
                      HSN-wise Breakdown
                    </Heading>
                    <Table>
                      <Table.Header>
                        <Table.Row>
                          <Table.HeaderCell>HSN Code</Table.HeaderCell>
                          <Table.HeaderCell>Quantity</Table.HeaderCell>
                          <Table.HeaderCell>Taxable Value</Table.HeaderCell>
                          <Table.HeaderCell>CGST</Table.HeaderCell>
                          <Table.HeaderCell>SGST</Table.HeaderCell>
                          <Table.HeaderCell>IGST</Table.HeaderCell>
                          <Table.HeaderCell>Total</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body>
                        {gst.hsn_breakdown.map((row: any) => (
                          <Table.Row key={row.hsn_code}>
                            <Table.Cell className="font-mono">
                              {row.hsn_code}
                            </Table.Cell>
                            <Table.Cell>{row.quantity}</Table.Cell>
                            <Table.Cell className="font-mono">
                              {Number(row.taxable_value).toLocaleString()}
                            </Table.Cell>
                            <Table.Cell className="font-mono">
                              {Number(row.cgst).toLocaleString()}
                            </Table.Cell>
                            <Table.Cell className="font-mono">
                              {Number(row.sgst).toLocaleString()}
                            </Table.Cell>
                            <Table.Cell className="font-mono">
                              {Number(row.igst).toLocaleString()}
                            </Table.Cell>
                            <Table.Cell className="font-mono">
                              {Number(row.total).toLocaleString()}
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                  </>
                )}
              </>
            )}
          </div>
        </Tabs.Content>
      </Tabs>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Analytics",
  icon: ChartBar,
});

export default AnalyticsPage;
