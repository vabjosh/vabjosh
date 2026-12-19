import { defineRouteConfig } from "@medusajs/admin-sdk";
import { DocumentText } from "@medusajs/icons";
import {
  Container,
  Heading,
  Table,
  Badge,
  Text,
} from "@medusajs/ui";
import { useInvoices } from "../../hooks/api";

const statusColors: Record<string, "green" | "orange" | "red" | "blue" | "grey" | "purple"> = {
  draft: "grey",
  issued: "blue",
  sent: "blue",
  partially_paid: "orange",
  paid: "green",
  overdue: "red",
  cancelled: "grey",
  void: "grey",
};

const InvoicesPage = () => {
  const { data, isLoading } = useInvoices();

  const invoices = (data as any)?.invoices || [];

  return (
    <Container>
      <div className="flex items-center justify-between mb-6">
        <Heading level="h1">Invoices</Heading>
      </div>

      {isLoading ? (
        <Text>Loading invoices...</Text>
      ) : invoices.length === 0 ? (
        <Text className="text-ui-fg-subtle">
          No invoices yet. Invoices will be generated when orders are placed.
        </Text>
      ) : (
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell>Invoice #</Table.HeaderCell>
              <Table.HeaderCell>Type</Table.HeaderCell>
              <Table.HeaderCell>Status</Table.HeaderCell>
              <Table.HeaderCell>Buyer</Table.HeaderCell>
              <Table.HeaderCell>Grand Total</Table.HeaderCell>
              <Table.HeaderCell>Amount Due</Table.HeaderCell>
              <Table.HeaderCell>Issue Date</Table.HeaderCell>
              <Table.HeaderCell>Due Date</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {invoices.map((inv: any) => (
              <Table.Row key={inv.id}>
                <Table.Cell>
                  <Text className="font-mono text-sm">
                    {inv.invoice_number}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  <Text className="capitalize">
                    {inv.invoice_type?.replace("_", " ")}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  <Badge color={statusColors[inv.status] || "grey"}>
                    {inv.status}
                  </Badge>
                </Table.Cell>
                <Table.Cell>{inv.buyer_name || "-"}</Table.Cell>
                <Table.Cell>
                  <Text className="font-mono">
                    {inv.currency_code?.toUpperCase()}{" "}
                    {Number(inv.grand_total).toLocaleString()}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  <Text className="font-mono">
                    {Number(inv.amount_due) > 0
                      ? `${inv.currency_code?.toUpperCase()} ${Number(inv.amount_due).toLocaleString()}`
                      : "-"}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  {inv.issue_date
                    ? new Date(inv.issue_date).toLocaleDateString()
                    : "-"}
                </Table.Cell>
                <Table.Cell>
                  {inv.due_date
                    ? new Date(inv.due_date).toLocaleDateString()
                    : "-"}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      )}

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Container>
          <Text className="text-ui-fg-subtle text-sm">GST Compliance</Text>
          <Text className="mt-1 text-sm">
            All invoices include CGST/SGST/IGST breakdown, HSN codes, and
            support for IRN (Invoice Reference Number) for e-invoicing
            compliance.
          </Text>
        </Container>
        <Container>
          <Text className="text-ui-fg-subtle text-sm">Auto-Numbering</Text>
          <Text className="mt-1 text-sm">
            Invoice numbers are auto-generated per financial year with format
            INV/YYYY-YY/NNNNNN for sequential tracking.
          </Text>
        </Container>
        <Container>
          <Text className="text-ui-fg-subtle text-sm">Credit Notes</Text>
          <Text className="mt-1 text-sm">
            Create credit notes and debit notes linked to original invoices for
            returns, adjustments, and corrections.
          </Text>
        </Container>
      </div>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Invoices",
  icon: DocumentText,
});

export default InvoicesPage;
