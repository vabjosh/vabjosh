import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { INVOICING_MODULE } from "../../../../../modules/invoicing";

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const { amount, payment_reference, notes } = req.body as any;

  if (!amount || amount <= 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Payment amount must be positive"
    );
  }

  const invoice = await invoicingService.retrieveInvoice(req.params.id);

  if (!["issued", "sent", "partially_paid", "overdue"].includes(invoice.status)) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Invoice is not in a payable state"
    );
  }

  const newAmountPaid = Number(invoice.amount_paid) + Number(amount);
  const grandTotal = Number(invoice.grand_total);
  const newAmountDue = grandTotal - newAmountPaid;

  const updateData: Record<string, any> = {
    id: req.params.id,
    amount_paid: newAmountPaid,
    amount_due: Math.max(0, newAmountDue),
  };

  if (newAmountPaid >= grandTotal) {
    updateData.status = "paid";
    updateData.paid_at = new Date();
  } else {
    updateData.status = "partially_paid";
  }

  if (notes) {
    updateData.notes = [invoice.notes, `Payment: ${amount} - ${payment_reference || ""} - ${notes}`]
      .filter(Boolean)
      .join("\n");
  }

  await invoicingService.updateInvoices(updateData);

  const updated = await invoicingService.retrieveInvoice(req.params.id, {
    relations: ["line_items"],
  });

  res.json({ invoice: updated });
}
