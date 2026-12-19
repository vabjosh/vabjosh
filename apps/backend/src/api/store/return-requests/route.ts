import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { RETURN_REQUESTS_MODULE } from "../../../modules/return-requests"
import { ORDER_TIMELINE_MODULE } from "../../../modules/order-timeline"
import { MedusaError } from "@medusajs/framework/utils"

export async function GET(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  const { customer_id } = req.auth_context.app_metadata as {
    customer_id: string
  }
  if (!customer_id) {
    throw new MedusaError(MedusaError.Types.NOT_ALLOWED, "Customer not found")
  }

  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  const filters: Record<string, unknown> = { customer_id }
  if (req.query.order_id) filters.order_id = req.query.order_id
  if (req.query.status) filters.status = req.query.status

  const returns = await returnService.listReturnRequests(filters, {
    relations: ["items"],
    order: { created_at: "DESC" },
  })
  res.json({ return_requests: returns })
}

export async function POST(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  const { customer_id } = req.auth_context.app_metadata as {
    customer_id: string
  }
  if (!customer_id) {
    throw new MedusaError(MedusaError.Types.NOT_ALLOWED, "Customer not found")
  }

  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  const timelineService = req.scope.resolve(ORDER_TIMELINE_MODULE)

  const { items, ...rest } = req.body as any

  const returnReq = await returnService.createReturnRequests({
    ...rest,
    customer_id,
    status: "requested",
  })

  if (items && items.length > 0) {
    for (const item of items) {
      await returnService.createReturnRequestItems({
        return_request_id: returnReq.id,
        ...item,
      })
    }
  }

  await timelineService.createOrderTimelineEvents({
    order_id: rest.order_id,
    event_type:
      rest.request_type === "exchange"
        ? "exchange_requested"
        : "return_requested",
    title: `${rest.request_type === "exchange" ? "Exchange" : "Return"} requested`,
    description: rest.reason_detail || rest.reason_category,
    actor_id: customer_id,
    actor_type: "customer",
    metadata: { return_request_id: returnReq.id },
  })

  const result = await returnService.retrieveReturnRequest(returnReq.id, {
    relations: ["items"],
  })
  res.status(201).json({ return_request: result })
}
