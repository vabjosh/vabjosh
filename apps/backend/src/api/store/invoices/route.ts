import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INVOICING_MODULE } from "../../../modules/invoicing";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const customerId = (req as any).auth_context?.actor_id;

  if (!customerId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const { offset = 0, limit = 20 } = req.query as any;

  const [invoices, count] = await invoicingService.listAndCountInvoices(
    { customer_id: customerId, status: { $ne: "draft" } },
    {
      skip: Number(offset),
      take: Number(limit),
      order: { created_at: "DESC" },
      relations: ["line_items"],
    }
  );

  res.json({ invoices, count, offset: Number(offset), limit: Number(limit) });
}
