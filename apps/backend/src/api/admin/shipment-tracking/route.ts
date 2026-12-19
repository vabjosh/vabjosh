import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SHIPMENT_TRACKING_MODULE } from "../../../modules/shipment-tracking"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const trackingService = req.scope.resolve(SHIPMENT_TRACKING_MODULE)
  const filters: Record<string, unknown> = {}
  if (req.query.order_id) filters.order_id = req.query.order_id
  if (req.query.status) filters.status = req.query.status
  if (req.query.carrier_code) filters.carrier_code = req.query.carrier_code

  const shipments = await trackingService.listShipmentTrackings(filters, {
    order: { created_at: "DESC" },
  })
  res.json({ shipments })
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const trackingService = req.scope.resolve(SHIPMENT_TRACKING_MODULE)
  const shipment = await trackingService.createShipmentTrackings(req.body as any)
  res.status(201).json({ shipment })
}
