import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { ORDER_TIMELINE_MODULE } from "../../../../modules/order-timeline"

export async function GET(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  const timelineService = req.scope.resolve(ORDER_TIMELINE_MODULE)
  const events = await timelineService.listOrderTimelineEvents(
    { order_id: req.params.orderId },
    { order: { created_at: "DESC" } }
  )

  const publicEvents = events.filter(
    (e: any) => !["note_added"].includes(e.event_type)
  )

  res.json({ timeline_events: publicEvents })
}
