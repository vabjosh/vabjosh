import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { PURCHASE_ORDERS_MODULE } from "../../../../../modules/purchase-orders";

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PURCHASE_ORDERS_MODULE);

  const item = await service.createPurchaseOrderItems({
    ...(req.body as any),
    purchase_order_id: req.params.id,
  });

  res.status(201).json({ item });
}
