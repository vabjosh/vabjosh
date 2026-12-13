import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const RETURN_KEY = ["return-requests"]

export const useReturnRequests = (filters?: Record<string, string>) => {
  const params = new URLSearchParams(filters)
  return useQuery({
    queryKey: [...RETURN_KEY, filters],
    queryFn: () =>
      sdk.client.fetch(`/admin/return-requests?${params}`, { method: "GET" }),
  })
}

export const useReturnRequest = (id: string) => {
  return useQuery({
    queryKey: [...RETURN_KEY, id],
    queryFn: () =>
      sdk.client.fetch(`/admin/return-requests/${id}`, { method: "GET" }),
    enabled: !!id,
  })
}

export const useUpdateReturnRequest = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/return-requests/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: RETURN_KEY }),
  })
}

export const useDeleteReturnRequest = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/return-requests/${id}`, { method: "DELETE" }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: RETURN_KEY }),
  })
}
