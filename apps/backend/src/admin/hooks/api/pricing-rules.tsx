import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { sdk } from "../../lib/client"

const VOLUME_KEY = "volume-pricing-rules"
const WHOLESALE_KEY = "wholesale-pricing-tiers"
const OVERRIDE_KEY = "pricing-overrides"

export const useVolumePricingRules = (query?: Record<string, unknown>) => {
  return useQuery({
    queryKey: [VOLUME_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/volume-pricing-rules", { query }),
  })
}

export const useCreateVolumePricingRule = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/volume-pricing-rules", {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [VOLUME_KEY] }),
  })
}

export const useUpdateVolumePricingRule = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/volume-pricing-rules/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [VOLUME_KEY] }),
  })
}

export const useDeleteVolumePricingRule = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/volume-pricing-rules/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [VOLUME_KEY] }),
  })
}

export const useWholesalePricingTiers = (query?: Record<string, unknown>) => {
  return useQuery({
    queryKey: [WHOLESALE_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/wholesale-pricing-tiers", { query }),
  })
}

export const useCreateWholesalePricingTier = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/wholesale-pricing-tiers", {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [WHOLESALE_KEY] }),
  })
}

export const useUpdateWholesalePricingTier = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/wholesale-pricing-tiers/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [WHOLESALE_KEY] }),
  })
}

export const useDeleteWholesalePricingTier = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/wholesale-pricing-tiers/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [WHOLESALE_KEY] }),
  })
}

export const usePricingOverrides = (query?: Record<string, unknown>) => {
  return useQuery({
    queryKey: [OVERRIDE_KEY, query],
    queryFn: () =>
      sdk.client.fetch("/admin/pricing-overrides", { query }),
  })
}

export const useCreatePricingOverride = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch("/admin/pricing-overrides", {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [OVERRIDE_KEY] }),
  })
}

export const useUpdatePricingOverride = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      sdk.client.fetch(`/admin/pricing-overrides/${id}`, {
        method: "POST",
        body: data,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [OVERRIDE_KEY] }),
  })
}

export const useDeletePricingOverride = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      sdk.client.fetch(`/admin/pricing-overrides/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [OVERRIDE_KEY] }),
  })
}
