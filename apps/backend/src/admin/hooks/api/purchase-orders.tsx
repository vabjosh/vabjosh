import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

const QUERY_KEY = "purchase-orders";

export const usePurchaseOrders = (query?: Record<string, string>) => {
  return useQuery({
    queryKey: [QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/purchase-orders", { query }),
  });
};

export const usePurchaseOrder = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () =>
      sdk.client.fetch(`/admin/purchase-orders/${id}`),
  });
};

export const useCreatePurchaseOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/purchase-orders", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useUpdatePurchaseOrder = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/purchase-orders/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};
