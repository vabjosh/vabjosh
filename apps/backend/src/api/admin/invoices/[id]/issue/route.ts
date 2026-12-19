import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { INVOICING_MODULE } from "../../../../../modules/invoicing";

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const invoice = await invoicingService.retrieveInvoice(req.params.id, {
    relations: ["line_items"],
  });

  if (invoice.status !== "draft") {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Only draft invoices can be issued"
    );
  }

  if (!invoice.line_items?.length) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Invoice must have at least one line item"
    );
  }

  await invoicingService.updateInvoices({
    id: req.params.id,
    status: "issued",
    issue_date: new Date(),
  });

  const updated = await invoicingService.retrieveInvoice(req.params.id, {
    relations: ["line_items"],
  });

  res.json({ invoice: updated });
}
