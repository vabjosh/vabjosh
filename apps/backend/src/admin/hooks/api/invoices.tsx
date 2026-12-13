import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

export const useInvoices = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["invoices", query],
    queryFn: () =>
      sdk.client.fetch("/admin/invoices", { query }),
  });
};

export const useInvoice = (id: string) => {
  return useQuery({
    queryKey: ["invoice", id],
    queryFn: () =>
      sdk.client.fetch(`/admin/invoices/${id}`),
    enabled: !!id,
  });
};
