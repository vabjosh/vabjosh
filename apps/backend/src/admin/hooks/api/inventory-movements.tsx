import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const MOVEMENT_QUERY_KEY = "inventory-movements"
const ALERT_QUERY_KEY = "low-stock-alerts"

export const useInventoryMovements = (query?: Record<string, unknown>) => {
  return useQuery({
    queryKey: [MOVEMENT_QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/inventory-movements", {
        query,
      }),
  })
}

export const useCreateStockAdjustment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/stock-adjustments", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MOVEMENT_QUERY_KEY] })
    },
  })
}

export const useCreateWarehouseTransfer = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/warehouse-transfers", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MOVEMENT_QUERY_KEY] })
    },
  })
}

export const useLowStockAlerts = (query?: Record<string, unknown>) => {
  return useQuery({
    queryKey: [ALERT_QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/low-stock-alerts", {
        query,
      }),
  })
}

export const useCreateLowStockAlert = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/low-stock-alerts", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ALERT_QUERY_KEY] })
    },
  })
}

export const useUpdateLowStockAlert = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/low-stock-alerts/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ALERT_QUERY_KEY] })
    },
  })
}

export const useDeleteLowStockAlert = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/low-stock-alerts/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ALERT_QUERY_KEY] })
    },
  })
}
