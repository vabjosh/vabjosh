import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INVOICING_MODULE } from "../../../../modules/invoicing";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const invoice = await invoicingService.retrieveInvoice(req.params.id, {
    relations: ["line_items"],
  });
  res.json({ invoice });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const data = req.body as any;

  await invoicingService.updateInvoices({ id: req.params.id, ...data });

  const invoice = await invoicingService.retrieveInvoice(req.params.id, {
    relations: ["line_items"],
  });

  res.json({ invoice });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);

  const invoice = await invoicingService.retrieveInvoice(req.params.id);
  if (invoice.status !== "draft") {
    res.status(400).json({ message: "Only draft invoices can be deleted" });
    return;
  }

  await invoicingService.deleteInvoices(req.params.id);
  res.json({ id: req.params.id, deleted: true });
}
