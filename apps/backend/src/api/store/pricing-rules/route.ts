import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { PRICING_RULES_MODULE } from "../../../modules/pricing-rules"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PRICING_RULES_MODULE)

  const { product_id, variant_id, quantity, currency_code } = req.query as {
    product_id?: string
    variant_id?: string
    quantity?: string
    currency_code?: string
  }

  const currency = currency_code || "inr"
  const qty = Number(quantity) || 1

  const volumeFilters: Record<string, unknown> = {
    is_active: true,
    currency_code: currency,
  }
  if (product_id) volumeFilters.product_id = product_id

  const volumeRules = await service.listVolumePricingRules(volumeFilters, {
    order: { priority: "DESC", min_quantity: "ASC" },
  })

  const applicableVolumeRule = volumeRules.find(
    (r: any) => qty >= r.min_quantity && (!r.max_quantity || qty <= r.max_quantity)
  )

  const overrideFilters: Record<string, unknown> = {
    is_active: true,
    currency_code: currency,
  }
  if (product_id) overrideFilters.product_id = product_id
  if (variant_id) overrideFilters.variant_id = variant_id

  const overrides = await service.listPricingOverrides(overrideFilters, {
    order: { priority: "DESC" },
    take: 10,
  })

  const now = new Date()
  const activeOverrides = overrides.filter((o: any) => {
    if (o.starts_at && new Date(o.starts_at) > now) return false
    if (o.ends_at && new Date(o.ends_at) < now) return false
    return true
  })

  res.json({
    volume_rule: applicableVolumeRule || null,
    active_overrides: activeOverrides,
    currency_code: currency,
    quantity: qty,
  })
}
