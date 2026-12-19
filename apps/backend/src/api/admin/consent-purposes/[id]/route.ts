import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CONSENT_MANAGEMENT_MODULE } from "../../../../modules/consent-management"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)
  const purpose = await service.retrieveConsentPurpose(req.params.id)
  res.json({ consent_purpose: purpose })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)
  const purpose = await service.updateConsentPurposes({
    id: req.params.id,
    ...(req.body as any),
  })
  res.json({ consent_purpose: purpose })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)
  await service.deleteConsentPurposes(req.params.id)
  res.json({ id: req.params.id, object: "consent_purpose", deleted: true })
}
