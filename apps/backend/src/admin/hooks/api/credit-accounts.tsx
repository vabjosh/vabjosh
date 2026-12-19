import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

const QUERY_KEY = "credit-accounts";

export const useCreditAccounts = (query?: Record<string, string>) => {
  return useQuery({
    queryKey: [QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/credit-accounts", { query }),
  });
};

export const useCreditAccount = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () =>
      sdk.client.fetch(`/admin/credit-accounts/${id}`),
  });
};

export const useCreateCreditAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/credit-accounts", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useUpdateCreditAccount = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/credit-accounts/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useCreditTransactions = (accountId: string, query?: Record<string, string>) => {
  return useQuery({
    queryKey: [QUERY_KEY, accountId, "transactions", query],
    queryFn: () =>
      sdk.client.fetch(`/admin/credit-accounts/${accountId}/transactions`, { query }),
  });
};

export const useCreateCreditTransaction = (accountId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/credit-accounts/${accountId}/transactions`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};
