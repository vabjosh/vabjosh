import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INVOICING_MODULE } from "../../../../modules/invoicing";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const { month, year } = req.query as any;

  const targetYear = Number(year) || new Date().getFullYear();
  const targetMonth = Number(month) || new Date().getMonth() + 1;

  const startDate = new Date(targetYear, targetMonth - 1, 1);
  const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59);

  const [invoices] = await invoicingService.listAndCountInvoices(
    {
      status: { $in: ["issued", "sent", "partially_paid", "paid"] },
      issue_date: { $gte: startDate, $lte: endDate },
    },
    { take: 10000, relations: ["line_items"] }
  );

  let totalTaxableValue = 0;
  let totalCgst = 0;
  let totalSgst = 0;
  let totalIgst = 0;
  let totalCess = 0;
  let totalInvoiceValue = 0;

  const hsnBreakdown = new Map<string, {
    hsn_code: string;
    taxable_value: number;
    cgst: number;
    sgst: number;
    igst: number;
    cess: number;
    total: number;
    quantity: number;
  }>();

  for (const inv of invoices) {
    totalTaxableValue += Number(inv.subtotal || 0);
    totalCgst += Number(inv.cgst_total || 0);
    totalSgst += Number(inv.sgst_total || 0);
    totalIgst += Number(inv.igst_total || 0);
    totalCess += Number(inv.cess_total || 0);
    totalInvoiceValue += Number(inv.grand_total || 0);

    for (const item of inv.line_items || []) {
      const hsn = item.hsn_code || "UNCLASSIFIED";
      const existing = hsnBreakdown.get(hsn) || {
        hsn_code: hsn,
        taxable_value: 0,
        cgst: 0,
        sgst: 0,
        igst: 0,
        cess: 0,
        total: 0,
        quantity: 0,
      };
      existing.taxable_value += Number(item.taxable_value || 0);
      existing.cgst += Number(item.cgst_amount || 0);
      existing.sgst += Number(item.sgst_amount || 0);
      existing.igst += Number(item.igst_amount || 0);
      existing.cess += Number(item.cess_amount || 0);
      existing.total += Number(item.total || 0);
      existing.quantity += Number(item.quantity || 0);
      hsnBreakdown.set(hsn, existing);
    }
  }

  res.json({
    gst_summary: {
      period: { year: targetYear, month: targetMonth },
      invoice_count: invoices.length,
      totals: {
        taxable_value: totalTaxableValue,
        cgst: totalCgst,
        sgst: totalSgst,
        igst: totalIgst,
        cess: totalCess,
        invoice_value: totalInvoiceValue,
      },
      hsn_breakdown: Array.from(hsnBreakdown.values()).sort(
        (a, b) => b.taxable_value - a.taxable_value
      ),
    },
  });
}
