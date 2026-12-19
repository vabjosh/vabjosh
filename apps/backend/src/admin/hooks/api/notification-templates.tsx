import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

export const useNotificationTemplates = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["notification-templates", query],
    queryFn: () =>
      sdk.client.fetch("/admin/notification-templates", { query }),
  });
};

export const useNotificationLogs = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["notification-logs", query],
    queryFn: () =>
      sdk.client.fetch("/admin/notification-logs", { query }),
  });
};
