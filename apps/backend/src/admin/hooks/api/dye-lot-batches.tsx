import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const DYE_LOT_BATCH_QUERY_KEY = "dye-lot-batches"

export const useDyeLotBatches = (query?: Record<string, unknown>) => {
  return useQuery({
    queryKey: [DYE_LOT_BATCH_QUERY_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/dye-lot-batches", {
        query,
      }),
  })
}

export const useDyeLotBatch = (id: string) => {
  return useQuery({
    queryKey: [DYE_LOT_BATCH_QUERY_KEY, id],
    queryFn: () => sdk.client.fetch(`/admin/dye-lot-batches/${id}`),
    enabled: !!id,
  })
}

export const useCreateDyeLotBatch = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/dye-lot-batches", {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DYE_LOT_BATCH_QUERY_KEY] })
    },
  })
}

export const useUpdateDyeLotBatch = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/dye-lot-batches/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DYE_LOT_BATCH_QUERY_KEY] })
    },
  })
}

export const useDeleteDyeLotBatch = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/dye-lot-batches/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DYE_LOT_BATCH_QUERY_KEY] })
    },
  })
}
