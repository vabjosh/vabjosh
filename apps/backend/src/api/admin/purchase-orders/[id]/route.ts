import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { PURCHASE_ORDERS_MODULE } from "../../../../modules/purchase-orders";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PURCHASE_ORDERS_MODULE);

  const order = await service.retrievePurchaseOrder(
    req.params.id,
    { relations: ["items"] }
  );

  res.json({ purchase_order: order });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PURCHASE_ORDERS_MODULE);

  const order = await service.updatePurchaseOrders({
    id: req.params.id,
    ...(req.body as any),
  });

  res.json({ purchase_order: order });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PURCHASE_ORDERS_MODULE);

  await service.deletePurchaseOrders(req.params.id);

  res.json({ id: req.params.id, deleted: true });
}
