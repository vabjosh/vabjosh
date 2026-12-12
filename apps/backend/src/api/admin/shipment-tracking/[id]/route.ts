import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SHIPMENT_TRACKING_MODULE } from "../../../../modules/shipment-tracking"
import { ORDER_TIMELINE_MODULE } from "../../../../modules/order-timeline"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const trackingService = req.scope.resolve(SHIPMENT_TRACKING_MODULE)
  const shipment = await trackingService.retrieveShipmentTracking(req.params.id)
  res.json({ shipment })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const trackingService = req.scope.resolve(SHIPMENT_TRACKING_MODULE)
  const timelineService = req.scope.resolve(ORDER_TIMELINE_MODULE)

  const existing = await trackingService.retrieveShipmentTracking(req.params.id)
  const shipment = await trackingService.updateShipmentTrackings({
    id: req.params.id,
    ...req.body,
  })

  if (req.body.status && req.body.status !== existing.status) {
    const statusTitles: Record<string, string> = {
      picked_up: "Shipment picked up",
      in_transit: "Shipment in transit",
      out_for_delivery: "Out for delivery",
      delivered: "Shipment delivered",
      failed_attempt: "Delivery attempt failed",
      returned_to_sender: "Returned to sender",
      exception: "Shipment exception",
      cancelled: "Shipment cancelled",
    }

    await timelineService.createOrderTimelineEvents({
      order_id: existing.order_id,
      event_type:
        req.body.status === "delivered"
          ? "fulfilment_delivered"
          : "fulfilment_shipped",
      title: statusTitles[req.body.status] || `Shipment status: ${req.body.status}`,
      description: `Tracking: ${existing.tracking_number} (${existing.carrier_name})`,
      actor_type: "admin",
      metadata: {
        shipment_id: req.params.id,
        old_status: existing.status,
        new_status: req.body.status,
      },
    })
  }

  res.json({ shipment })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const trackingService = req.scope.resolve(SHIPMENT_TRACKING_MODULE)
  await trackingService.deleteShipmentTrackings(req.params.id)
  res.json({ id: req.params.id, object: "shipment_tracking", deleted: true })
}
