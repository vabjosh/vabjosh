import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sdk } from "../../lib/client";

const HSN_QUERY_KEY = "hsn-rates";
const PIN_QUERY_KEY = "pin-serviceability";

export const useHsnRates = (query?: Record<string, string>) => {
  return useQuery({
    queryKey: [HSN_QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/india-tax/hsn-rates", { query }),
  });
};

export const useCreateHsnRate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/india-tax/hsn-rates", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [HSN_QUERY_KEY] });
    },
  });
};

export const useCalculateTax = () => {
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/india-tax/tax-calculate", {
        method: "POST",
        body: data,
      }),
  });
};

export const usePinServiceability = (query?: Record<string, string>) => {
  return useQuery({
    queryKey: [PIN_QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/pin-serviceability", { query }),
  });
};
