import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { RETURN_REQUESTS_MODULE } from "../../../modules/return-requests"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  const filters: Record<string, unknown> = {}
  if (req.query.order_id) filters.order_id = req.query.order_id
  if (req.query.customer_id) filters.customer_id = req.query.customer_id
  if (req.query.status) filters.status = req.query.status
  if (req.query.request_type) filters.request_type = req.query.request_type

  const returns = await returnService.listReturnRequests(filters, {
    relations: ["items"],
    order: { created_at: "DESC" },
  })
  res.json({ return_requests: returns })
}
