import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const CART_RULES_KEY = ["cart-rules"]

export const useCartRules = (filters?: Record<string, string>) => {
  const params = new URLSearchParams(filters)
  return useQuery({
    queryKey: [...CART_RULES_KEY, filters],
    queryFn: () =>
      sdk.client.fetch(`/admin/cart-rules?${params}`, { method: "GET" }),
  })
}

export const useCartRule = (id: string) => {
  return useQuery({
    queryKey: [...CART_RULES_KEY, id],
    queryFn: () =>
      sdk.client.fetch(`/admin/cart-rules/${id}`, { method: "GET" }),
  })
}

export const useCreateCartRule = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/cart-rules", { method: "POST", body: data }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CART_RULES_KEY }),
  })
}

export const useUpdateCartRule = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/cart-rules/${id}`, { method: "POST", body: data }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CART_RULES_KEY }),
  })
}

export const useDeleteCartRule = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/cart-rules/${id}`, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CART_RULES_KEY }),
  })
}
