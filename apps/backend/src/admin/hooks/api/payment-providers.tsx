import { useQuery } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const PAYMENT_KEY = ["payment-providers"]

export const usePaymentProviders = () => {
  return useQuery({
    queryKey: PAYMENT_KEY,
    queryFn: () =>
      sdk.client.fetch("/admin/payment-providers", { method: "GET" }),
  })
}
