import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { PURCHASE_ORDERS_MODULE } from "../../../modules/purchase-orders";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PURCHASE_ORDERS_MODULE);

  const filters: Record<string, unknown> = {};
  if (req.query.company_id) filters.company_id = req.query.company_id;
  if (req.query.status) filters.status = req.query.status;
  if (req.query.customer_id) filters.customer_id = req.query.customer_id;

  const [orders, count] = await service.listAndCountPurchaseOrders(
    filters,
    {
      relations: ["items"],
      order: { created_at: "DESC" },
      take: Number(req.query.limit ?? 20),
      skip: Number(req.query.offset ?? 0),
    }
  );

  res.json({ purchase_orders: orders, count });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PURCHASE_ORDERS_MODULE);

  const { items, ...orderData } = req.body as any;

  const order = await service.createPurchaseOrders({
    ...orderData,
    po_date: orderData.po_date ?? new Date().toISOString(),
  });

  if (items?.length) {
    for (const item of items) {
      await service.createPurchaseOrderItems({
        ...item,
        purchase_order_id: order.id,
      });
    }
  }

  const result = await service.retrievePurchaseOrder(order.id, {
    relations: ["items"],
  });

  res.status(201).json({ purchase_order: result });
}
