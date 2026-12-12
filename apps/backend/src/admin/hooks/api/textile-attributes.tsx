import { FetchError } from "@medusajs/js-sdk";
import {
  QueryKey,
  useMutation,
  UseMutationOptions,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import { queryKeysFactory } from "../../lib/query-key-factory";
import { sdk } from "../../lib/client";

const TEXTILE_ATTR_KEY = "textile_attribute" as const;
export const textileAttrQueryKey = queryKeysFactory(TEXTILE_ATTR_KEY);

interface AttributeValue {
  id: string;
  value: string;
  label: string | null;
  display_order: number;
}

interface TextileAttribute {
  id: string;
  name: string;
  code: string;
  description: string | null;
  type: string;
  unit: string | null;
  is_filterable: boolean;
  is_required: boolean;
  display_order: number;
  values: AttributeValue[];
}

interface TextileAttributeListResponse {
  textile_attributes: TextileAttribute[];
  count: number;
}

interface TextileAttributeResponse {
  textile_attribute: TextileAttribute;
}

export const useTextileAttributes = (
  query?: Record<string, string>,
  options?: UseQueryOptions<
    TextileAttributeListResponse,
    FetchError,
    TextileAttributeListResponse,
    QueryKey
  >
) => {
  const filterQuery = query ? new URLSearchParams(query).toString() : "";

  return useQuery({
    queryKey: textileAttrQueryKey.list(query),
    queryFn: () =>
      sdk.client.fetch<TextileAttributeListResponse>(
        `/admin/textile-attributes${filterQuery ? `?${filterQuery}` : ""}`,
        { method: "GET" }
      ),
    ...options,
  });
};

export const useTextileAttribute = (
  id: string,
  options?: UseQueryOptions<
    TextileAttributeResponse,
    FetchError,
    TextileAttributeResponse,
    QueryKey
  >
) => {
  return useQuery({
    queryKey: textileAttrQueryKey.detail(id),
    queryFn: () =>
      sdk.client.fetch<TextileAttributeResponse>(
        `/admin/textile-attributes/${id}`,
        { method: "GET" }
      ),
    ...options,
  });
};

export const useCreateTextileAttribute = (
  options?: UseMutationOptions<
    TextileAttributeResponse,
    FetchError,
    Record<string, unknown>
  >
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      sdk.client.fetch<TextileAttributeResponse>(`/admin/textile-attributes`, {
        method: "POST",
        body: payload,
      }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({
        queryKey: textileAttrQueryKey.lists(),
      });
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};

export const useUpdateTextileAttribute = (
  id: string,
  options?: UseMutationOptions<
    TextileAttributeResponse,
    FetchError,
    Record<string, unknown>
  >
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      sdk.client.fetch<TextileAttributeResponse>(
        `/admin/textile-attributes/${id}`,
        { method: "POST", body: payload }
      ),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({
        queryKey: textileAttrQueryKey.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: textileAttrQueryKey.detail(id),
      });
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};

export const useDeleteTextileAttribute = (
  options?: UseMutationOptions<Record<string, unknown>, FetchError, string>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      sdk.client.fetch<Record<string, unknown>>(
        `/admin/textile-attributes/${id}`,
        { method: "DELETE" }
      ),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({
        queryKey: textileAttrQueryKey.lists(),
      });
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};
