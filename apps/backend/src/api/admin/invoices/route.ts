import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INVOICING_MODULE } from "../../../modules/invoicing";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const { offset = 0, limit = 20, status, company_id, order_id } = req.query as any;

  const filters: Record<string, any> = {};
  if (status) filters.status = status;
  if (company_id) filters.company_id = company_id;
  if (order_id) filters.order_id = order_id;

  const [invoices, count] = await invoicingService.listAndCountInvoices(
    filters,
    {
      skip: Number(offset),
      take: Number(limit),
      order: { created_at: "DESC" },
      relations: ["line_items"],
    }
  );

  res.json({ invoices, count, offset: Number(offset), limit: Number(limit) });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const data = req.body as any;

  if (!data.invoice_number) {
    const fy = getFinancialYear();
    const [sequences] = await invoicingService.listAndCountInvoiceSequences(
      { financial_year: fy },
      { take: 1 }
    );

    let seq = sequences[0];
    if (!seq) {
      seq = await invoicingService.createInvoiceSequences({
        financial_year: fy,
        prefix: data.prefix || "INV",
        last_number: 0,
      });
    }

    const nextNum = seq.last_number + 1;
    await invoicingService.updateInvoiceSequences({
      id: seq.id,
      last_number: nextNum,
    });

    data.invoice_number = `${seq.prefix}/${fy}/${String(nextNum).padStart(6, "0")}`;
  }

  if (!data.issue_date) {
    data.issue_date = new Date();
  }

  const { line_items, ...invoiceData } = data;
  const invoice = await invoicingService.createInvoices(invoiceData);

  if (line_items?.length) {
    for (const item of line_items) {
      await invoicingService.createInvoiceLineItems({
        ...item,
        invoice_id: invoice.id,
      });
    }
  }

  const full = await invoicingService.retrieveInvoice(invoice.id, {
    relations: ["line_items"],
  });

  res.status(201).json({ invoice: full });
}

function getFinancialYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  if (month >= 4) {
    return `${year}-${(year + 1).toString().slice(-2)}`;
  }
  return `${year - 1}-${year.toString().slice(-2)}`;
}
