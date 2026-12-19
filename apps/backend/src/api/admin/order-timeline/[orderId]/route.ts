import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ORDER_TIMELINE_MODULE } from "../../../../modules/order-timeline"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const timelineService = req.scope.resolve(ORDER_TIMELINE_MODULE)
  const events = await timelineService.listOrderTimelineEvents(
    { order_id: req.params.orderId },
    { order: { created_at: "DESC" } }
  )
  res.json({ timeline_events: events })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const timelineService = req.scope.resolve(ORDER_TIMELINE_MODULE)
  const event = await timelineService.createOrderTimelineEvents({
    order_id: req.params.orderId,
    actor_type: "admin",
    ...(req.body as any),
  })
  res.status(201).json({ timeline_event: event })
}
