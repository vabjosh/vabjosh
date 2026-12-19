import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const SHIPMENT_KEY = ["shipment-tracking"]

export const useShipmentTrackings = (filters?: Record<string, string>) => {
  const params = new URLSearchParams(filters)
  return useQuery({
    queryKey: [...SHIPMENT_KEY, filters],
    queryFn: () =>
      sdk.client.fetch(`/admin/shipment-tracking?${params}`, { method: "GET" }),
  })
}

export const useShipmentTracking = (id: string) => {
  return useQuery({
    queryKey: [...SHIPMENT_KEY, id],
    queryFn: () =>
      sdk.client.fetch(`/admin/shipment-tracking/${id}`, { method: "GET" }),
    enabled: !!id,
  })
}

export const useCreateShipmentTracking = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/shipment-tracking", {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: SHIPMENT_KEY }),
  })
}

export const useUpdateShipmentTracking = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/shipment-tracking/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: SHIPMENT_KEY }),
  })
}

export const useDeleteShipmentTracking = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/shipment-tracking/${id}`, { method: "DELETE" }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: SHIPMENT_KEY }),
  })
}
