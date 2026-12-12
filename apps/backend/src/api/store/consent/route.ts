import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CONSENT_MANAGEMENT_MODULE } from "../../../modules/consent-management"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)

  const purposes = await service.listConsentPurposes(
    { is_active: true },
    { order: { display_order: "ASC" } }
  )

  const customerId = (req as any).auth_context?.actor_id
  let customerConsents: any[] = []

  if (customerId) {
    customerConsents = await service.listConsentRecords(
      { customer_id: customerId, status: "granted" },
      { order: { granted_at: "DESC" } }
    )
  }

  const consentMap = new Map(
    customerConsents.map((c: any) => [c.purpose_code, c])
  )

  const result = purposes.map((p: any) => ({
    code: p.code,
    name: p.name,
    description: p.description,
    is_required: p.is_required,
    legal_basis: p.legal_basis,
    granted: consentMap.has(p.code),
    granted_at: consentMap.get(p.code)?.granted_at || null,
  }))

  res.json({ consent_purposes: result })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)

  const customerId = (req as any).auth_context?.actor_id
  if (!customerId) {
    res.status(401).json({ message: "Authentication required" })
    return
  }

  const { consents } = req.body as {
    consents: Array<{
      purpose_code: string
      granted: boolean
      withdrawal_reason?: string
    }>
  }

  const results: any[] = []

  for (const consent of consents) {
    if (consent.granted) {
      const existing = await service.listConsentRecords({
        customer_id: customerId,
        purpose_code: consent.purpose_code,
        status: "granted",
      })

      if (existing.length === 0) {
        const record = await service.createConsentRecords({
          customer_id: customerId,
          purpose_code: consent.purpose_code,
          status: "granted",
          granted_at: new Date(),
          ip_address:
            req.headers["x-forwarded-for"]?.toString() ||
            req.socket.remoteAddress,
          user_agent: req.headers["user-agent"],
        })
        results.push(record)
      } else {
        results.push(existing[0])
      }
    } else {
      const existing = await service.listConsentRecords({
        customer_id: customerId,
        purpose_code: consent.purpose_code,
        status: "granted",
      })

      for (const record of existing) {
        const updated = await service.updateConsentRecords({
          id: record.id,
          status: "withdrawn",
          withdrawn_at: new Date(),
          withdrawal_reason: consent.withdrawal_reason,
        })
        results.push(updated)
      }
    }
  }

  res.json({ consent_records: results })
}
