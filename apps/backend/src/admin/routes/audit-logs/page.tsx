import { defineRouteConfig } from "@medusajs/admin-sdk";
import { LockClosedSolid } from "@medusajs/icons";
import {
  Container,
  Heading,
  Table,
  Badge,
  Text,
  Tabs,
} from "@medusajs/ui";
import { useAuditLogs, useAuditLogStats } from "../../hooks/api";

const severityColors: Record<string, "green" | "orange" | "red" | "grey"> = {
  info: "grey",
  warning: "orange",
  critical: "red",
};

const AuditLogsPage = () => {
  const { data: logsData, isLoading: loadingLogs } = useAuditLogs({
    limit: 100,
  });
  const { data: statsData, isLoading: loadingStats } = useAuditLogStats({
    period: "24h",
  });

  const entries = (logsData as any)?.audit_entries || [];
  const stats = (statsData as any)?.stats;

  return (
    <Container>
      <Heading level="h1" className="mb-6">
        Audit Logs
      </Heading>

      <Tabs defaultValue="log">
        <Tabs.List>
          <Tabs.Trigger value="log">
            Recent Activity ({entries.length})
          </Tabs.Trigger>
          <Tabs.Trigger value="stats">Security Stats</Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="log">
          <div className="mt-4">
            {loadingLogs ? (
              <Text>Loading audit logs...</Text>
            ) : entries.length === 0 ? (
              <Text className="text-ui-fg-subtle">
                No audit entries recorded yet. Admin actions will be logged
                automatically.
              </Text>
            ) : (
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>Time</Table.HeaderCell>
                    <Table.HeaderCell>Event</Table.HeaderCell>
                    <Table.HeaderCell>Action</Table.HeaderCell>
                    <Table.HeaderCell>Actor</Table.HeaderCell>
                    <Table.HeaderCell>Entity</Table.HeaderCell>
                    <Table.HeaderCell>Severity</Table.HeaderCell>
                    <Table.HeaderCell>IP</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {entries.map((entry: any) => (
                    <Table.Row key={entry.id}>
                      <Table.Cell>
                        <Text className="text-xs">
                          {new Date(entry.created_at).toLocaleString()}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Text className="font-mono text-xs">
                          {entry.event_type}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge color="blue">{entry.action}</Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <Text className="text-xs">
                          {entry.actor_email || entry.actor_id || entry.actor_type}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Text className="text-xs font-mono">
                          {entry.entity_type
                            ? `${entry.entity_type}/${entry.entity_id?.slice(0, 12) || ""}`
                            : "-"}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge
                          color={severityColors[entry.severity] || "grey"}
                        >
                          {entry.severity}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <Text className="text-xs">{entry.ip_address || "-"}</Text>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            )}
          </div>
        </Tabs.Content>

        <Tabs.Content value="stats">
          <div className="mt-4">
            {loadingStats ? (
              <Text>Loading stats...</Text>
            ) : !stats ? (
              <Text className="text-ui-fg-subtle">No stats available.</Text>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <Container>
                    <Text className="text-ui-fg-subtle text-sm">
                      Total Events ({stats.period})
                    </Text>
                    <Text className="text-2xl font-semibold mt-1">
                      {stats.total_events}
                    </Text>
                  </Container>
                  <Container>
                    <Text className="text-ui-fg-subtle text-sm">
                      Login Failures
                    </Text>
                    <Text className="text-2xl font-semibold mt-1">
                      {stats.login_failures}
                    </Text>
                    {stats.login_failures > 10 && (
                      <Badge color="red" className="mt-1">
                        High
                      </Badge>
                    )}
                  </Container>
                  <Container>
                    <Text className="text-ui-fg-subtle text-sm">
                      Critical Events
                    </Text>
                    <Text className="text-2xl font-semibold mt-1">
                      {stats.by_severity?.critical || 0}
                    </Text>
                  </Container>
                </div>

                {stats.by_action &&
                  Object.keys(stats.by_action).length > 0 && (
                    <>
                      <Heading level="h2" className="mb-3">
                        Events by Action
                      </Heading>
                      <div className="grid grid-cols-4 gap-2 mb-6">
                        {Object.entries(stats.by_action).map(
                          ([action, count]: [string, any]) => (
                            <Container key={action}>
                              <Text className="text-xs text-ui-fg-subtle">
                                {action}
                              </Text>
                              <Text className="font-semibold">{count}</Text>
                            </Container>
                          )
                        )}
                      </div>
                    </>
                  )}

                <div className="grid grid-cols-2 gap-4">
                  <Container>
                    <Text className="text-ui-fg-subtle text-sm">
                      CERT-In Compliance
                    </Text>
                    <Text className="mt-1 text-sm">
                      All admin actions are logged with IP addresses, user
                      agents, timestamps, and actor identities. Logs are
                      immutable and retained per CERT-In requirements.
                    </Text>
                  </Container>
                  <Container>
                    <Text className="text-ui-fg-subtle text-sm">
                      DPDP Act Compliance
                    </Text>
                    <Text className="mt-1 text-sm">
                      Data access and deletion events are tracked. Consent
                      changes are logged with actor, timestamp, and scope for
                      data privacy audit trails.
                    </Text>
                  </Container>
                </div>
              </>
            )}
          </div>
        </Tabs.Content>
      </Tabs>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Audit Logs",
  icon: LockClosedSolid,
});

export default AuditLogsPage;
