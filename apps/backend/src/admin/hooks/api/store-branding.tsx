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

const STORE_BRANDING_QUERY_KEY = "store_branding" as const;
export const storeBrandingQueryKey = queryKeysFactory(STORE_BRANDING_QUERY_KEY);

interface StoreBrandingPolicy {
  id: string;
  type: string;
  title: string;
  content: string;
  is_published: boolean;
  locale: string;
}

interface StoreBranding {
  id: string;
  business_name: string;
  store_name: string;
  store_description: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  primary_color: string;
  secondary_color: string;
  accent_color: string | null;
  font_family: string;
  heading_font_family: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  support_email: string | null;
  support_phone: string | null;
  business_address: string | null;
  business_city: string | null;
  business_state: string | null;
  business_zip: string | null;
  business_country: string | null;
  gstin: string | null;
  grievance_officer_name: string | null;
  grievance_officer_email: string | null;
  grievance_officer_phone: string | null;
  social_facebook: string | null;
  social_instagram: string | null;
  social_twitter: string | null;
  social_youtube: string | null;
  social_linkedin: string | null;
  social_pinterest: string | null;
  default_currency_code: string;
  default_country_code: string;
  default_locale: string;
  metadata: Record<string, unknown> | null;
  policies: StoreBrandingPolicy[];
}

interface StoreBrandingListResponse {
  store_brandings: StoreBranding[];
  count: number;
}

interface StoreBrandingResponse {
  store_branding: StoreBranding;
}

export const useStoreBrandings = (
  query?: Record<string, string>,
  options?: UseQueryOptions<
    StoreBrandingListResponse,
    FetchError,
    StoreBrandingListResponse,
    QueryKey
  >
) => {
  const filterQuery = query ? new URLSearchParams(query).toString() : "";

  return useQuery({
    queryKey: storeBrandingQueryKey.list(query),
    queryFn: () =>
      sdk.client.fetch<StoreBrandingListResponse>(
        `/admin/store-branding${filterQuery ? `?${filterQuery}` : ""}`,
        { method: "GET" }
      ),
    ...options,
  });
};

export const useStoreBranding = (
  id: string,
  options?: UseQueryOptions<
    StoreBrandingResponse,
    FetchError,
    StoreBrandingResponse,
    QueryKey
  >
) => {
  return useQuery({
    queryKey: storeBrandingQueryKey.detail(id),
    queryFn: () =>
      sdk.client.fetch<StoreBrandingResponse>(`/admin/store-branding/${id}`, {
        method: "GET",
      }),
    ...options,
  });
};

export const useUpdateStoreBranding = (
  id: string,
  options?: UseMutationOptions<
    StoreBrandingResponse,
    FetchError,
    Record<string, unknown>
  >
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      sdk.client.fetch<StoreBrandingResponse>(`/admin/store-branding/${id}`, {
        method: "POST",
        body: payload,
      }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({
        queryKey: storeBrandingQueryKey.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: storeBrandingQueryKey.detail(id),
      });
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};
