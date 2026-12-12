import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { INVOICING_MODULE } from "../../../../modules/invoicing";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const customerId = (req as any).auth_context?.actor_id;

  if (!customerId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const invoice = await invoicingService.retrieveInvoice(req.params.id, {
    relations: ["line_items"],
  });

  if (invoice.customer_id !== customerId) {
    throw new MedusaError(
      MedusaError.Types.NOT_ALLOWED,
      "You can only view your own invoices"
    );
  }

  res.json({ invoice });
}
