import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { RETURN_REQUESTS_MODULE } from "../../../../modules/return-requests"
import { ORDER_TIMELINE_MODULE } from "../../../../modules/order-timeline"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  const returnReq = await returnService.retrieveReturnRequest(req.params.id, {
    relations: ["items"],
  })
  res.json({ return_request: returnReq })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  const timelineService = req.scope.resolve(ORDER_TIMELINE_MODULE)

  const existing = await returnService.retrieveReturnRequest(req.params.id)

  const updated = await returnService.updateReturnRequests({
    id: req.params.id,
    ...(req.body as any),
  })

  const body = req.body as any
  if (body.status && body.status !== existing.status) {
    const eventMap: Record<string, { type: string; title: string }> = {
      approved: {
        type: existing.request_type === "exchange" ? "exchange_requested" : "return_requested",
        title: `${existing.request_type === "exchange" ? "Exchange" : "Return"} approved`,
      },
      rejected: {
        type: existing.request_type === "exchange" ? "exchange_requested" : "return_requested",
        title: `${existing.request_type === "exchange" ? "Exchange" : "Return"} rejected`,
      },
      items_received: {
        type: "return_received",
        title: "Return items received",
      },
      refund_initiated: {
        type: "return_completed",
        title: "Refund initiated",
      },
      completed: {
        type: existing.request_type === "exchange" ? "exchange_completed" : "return_completed",
        title: `${existing.request_type === "exchange" ? "Exchange" : "Return"} completed`,
      },
      cancelled: {
        type: "return_requested",
        title: `${existing.request_type === "exchange" ? "Exchange" : "Return"} cancelled`,
      },
    }

    const eventInfo = eventMap[body.status]
    if (eventInfo) {
      await timelineService.createOrderTimelineEvents({
        order_id: existing.order_id,
        event_type: eventInfo.type,
        title: eventInfo.title,
        description: body.admin_notes || null,
        actor_type: "admin",
        metadata: {
          return_request_id: req.params.id,
          old_status: existing.status,
          new_status: body.status,
        },
      })
    }

    if (body.status === "approved") {
      await returnService.updateReturnRequests({
        id: req.params.id,
        approved_at: new Date().toISOString(),
      })
    } else if (body.status === "items_received") {
      await returnService.updateReturnRequests({
        id: req.params.id,
        received_at: new Date().toISOString(),
      })
    } else if (body.status === "completed" && existing.refund_amount) {
      await returnService.updateReturnRequests({
        id: req.params.id,
        refunded_at: new Date().toISOString(),
      })
    }
  }

  const result = await returnService.retrieveReturnRequest(req.params.id, {
    relations: ["items"],
  })
  res.json({ return_request: result })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  await returnService.deleteReturnRequests(req.params.id)
  res.json({ id: req.params.id, object: "return_request", deleted: true })
}
