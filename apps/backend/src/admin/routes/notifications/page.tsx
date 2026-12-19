import { defineRouteConfig } from "@medusajs/admin-sdk";
import { BellAlert } from "@medusajs/icons";
import {
  Container,
  Heading,
  Table,
  Badge,
  Text,
  Tabs,
} from "@medusajs/ui";
import { useNotificationTemplates, useNotificationLogs } from "../../hooks/api";

const statusColors: Record<string, "green" | "orange" | "red" | "blue" | "grey"> = {
  pending: "grey",
  sent: "blue",
  delivered: "green",
  failed: "red",
  bounced: "orange",
};

const channelColors: Record<string, "green" | "orange" | "blue" | "purple" | "grey"> = {
  email: "blue",
  sms: "green",
  push: "orange",
  whatsapp: "green",
  in_app: "purple",
};

const NotificationsPage = () => {
  const { data: templatesData, isLoading: loadingTemplates } =
    useNotificationTemplates();
  const { data: logsData, isLoading: loadingLogs } = useNotificationLogs();

  const templates = (templatesData as any)?.notification_templates || [];
  const logs = (logsData as any)?.notification_logs || [];

  return (
    <Container>
      <Heading level="h1" className="mb-6">
        Notifications
      </Heading>

      <Tabs defaultValue="templates">
        <Tabs.List>
          <Tabs.Trigger value="templates">
            Templates ({templates.length})
          </Tabs.Trigger>
          <Tabs.Trigger value="logs">
            Delivery Log ({logs.length})
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="templates">
          <div className="mt-4">
            {loadingTemplates ? (
              <Text>Loading templates...</Text>
            ) : templates.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No notification templates configured. Add templates for order
                confirmation, shipping updates, and payment receipts.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Name</Table.HeaderCell>
                    <Table.HeaderCell>Event</Table.HeaderCell>
                    <Table.HeaderCell>Channel</Table.HeaderCell>
                    <Table.HeaderCell>Active</Table.HeaderCell>
                    <Table.HeaderCell>Locale</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {templates.map((tpl: any) => (
                    <Table.Row key={tpl.id}>
                      <Table.Cell>{tpl.name}</Table.Cell>
                      <Table.Cell>
                        <Text className="font-mono text-sm">
                          {tpl.event_name}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={channelColors[tpl.channel] || "grey"}>
                          {tpl.channel}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={tpl.is_active ? "green" : "grey"}>
                          {tpl.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>{tpl.locale}</Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>

        <Tabs.Content value="logs">
          <div className="mt-4">
            {loadingLogs ? (
              <Text>Loading logs...</Text>
            ) : logs.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No notification logs yet.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Event</Table.HeaderCell>
                    <Table.HeaderCell>Channel</Table.HeaderCell>
                    <Table.HeaderCell>Recipient</Table.HeaderCell>
                    <Table.HeaderCell>Status</Table.HeaderCell>
                    <Table.HeaderCell>Sent At</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {logs.map((log: any) => (
                    <Table.Row key={log.id}>
                      <Table.Cell>
                        <Text className="font-mono text-sm">
                          {log.event_name}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color={channelColors[log.channel] || "grey"}>
                          {log.channel}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>{log.recipient}</Table.Cell>
                      <Table.Cell>
                        <Badge color={statusColors[log.status] || "grey"}>
                          {log.status}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        {log.sent_at
                          ? new Date(log.sent_at).toLocaleString()
                          : "-"}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>
      </Tabs>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <Container>
          <Text className="text-ui-fg-subtle text-sm">Supported Events</Text>
          <Text className="mt-1 text-sm">
            order.placed, order.shipped, order.delivered, payment.received,
            invoice.issued, quote.submitted, return.requested, credit.overdue
          </Text>
        </Container>
        <Container>
          <Text className="text-ui-fg-subtle text-sm">Channels</Text>
          <Text className="mt-1 text-sm">
            Email, SMS, Push notifications, WhatsApp, and In-app notifications.
            Templates use Handlebars syntax for dynamic content.
          </Text>
        </Container>
      </div>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Notifications",
  icon: BellAlert,
});

export default NotificationsPage;
