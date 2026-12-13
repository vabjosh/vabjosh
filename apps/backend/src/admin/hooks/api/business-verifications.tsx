import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

const QUERY_KEY = "business-verifications";

export const useBusinessVerifications = (query?: Record<string, string>) => {
  return useQuery({
    queryKey: [QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/business-verifications", {
        query,
      }),
  });
};

export const useBusinessVerification = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () =>
      sdk.client.fetch(`/admin/business-verifications/${id}`),
  });
};

export const useUpdateBusinessVerification = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/business-verifications/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};
