import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

export const useDashboard = () => {
  return useQuery({
    queryKey: ["analytics-dashboard"],
    queryFn: () =>
      sdk.client.fetch("/admin/analytics/dashboard"),
  });
};

export const useSalesAnalytics = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["analytics-sales", query],
    queryFn: () =>
      sdk.client.fetch("/admin/analytics/sales", { query }),
  });
};

export const useCustomerAnalytics = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["analytics-customers", query],
    queryFn: () =>
      sdk.client.fetch("/admin/analytics/customers", { query }),
  });
};

export const useGstSummary = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["analytics-gst-summary", query],
    queryFn: () =>
      sdk.client.fetch("/admin/analytics/gst-summary", { query }),
  });
};
