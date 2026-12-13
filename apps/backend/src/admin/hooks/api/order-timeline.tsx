import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const TIMELINE_KEY = ["order-timeline"]

export const useOrderTimeline = (orderId: string) => {
  return useQuery({
    queryKey: [...TIMELINE_KEY, orderId],
    queryFn: () =>
      sdk.client.fetch(`/admin/order-timeline/${orderId}`, { method: "GET" }),
    enabled: !!orderId,
  })
}

export const useCreateTimelineEvent = (orderId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/order-timeline/${orderId}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: [...TIMELINE_KEY, orderId],
      }),
  })
}
