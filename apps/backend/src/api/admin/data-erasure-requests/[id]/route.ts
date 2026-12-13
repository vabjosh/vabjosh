import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { CONSENT_MANAGEMENT_MODULE } from "../../../../modules/consent-management"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)
  const request = await service.retrieveDataErasureRequest(req.params.id)
  res.json({ data_erasure_request: request })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CONSENT_MANAGEMENT_MODULE)
  const request = await service.updateDataErasureRequests({
    id: req.params.id,
    ...(req.body as any),
  })
  res.json({ data_erasure_request: request })
}
