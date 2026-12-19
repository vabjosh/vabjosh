import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

export const useAuditLogs = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["audit-logs", query],
    queryFn: () =>
      sdk.client.fetch("/admin/audit-logs", { query }),
  });
};

export const useAuditLogStats = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["audit-log-stats", query],
    queryFn: () =>
      sdk.client.fetch("/admin/audit-logs/stats", { query }),
  });
};
