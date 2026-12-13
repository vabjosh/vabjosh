import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { INDIA_TAX_MODULE } from "../../../modules/india-tax";

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);

  const { items, buyer_state_code } = req.body as any;

  if (!items?.length || !buyer_state_code) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "items (array with hsn_code, price, quantity) and buyer_state_code are required"
    );
  }

  const sellerStateCode = process.env.SELLER_STATE_CODE ?? "27";
  const isInterState = sellerStateCode !== buyer_state_code;

  const lineItems: Array<{
    hsn_code: string; taxable_value: number; gst_rate_pct: number;
    cgst: number; sgst: number; igst: number; cess: number; total_tax: number;
  }> = [];

  for (const item of items) {
    const rates = await service.listHsnTaxRates(
      { hsn_code: item.hsn_code, is_active: true },
      { take: 1 }
    );

    const hsnRate = rates[0];
    const price = Number(item.price);
    const qty = Number(item.quantity ?? 1);
    const taxableValue = price * qty;

    let gstRate = hsnRate ? Number(hsnRate.gst_rate_pct) : 0;

    if (hsnRate?.price_threshold && hsnRate.rate_below_threshold !== null && hsnRate.rate_above_threshold !== null) {
      const threshold = Number(hsnRate.price_threshold);
      gstRate = price <= threshold
        ? Number(hsnRate.rate_below_threshold)
        : Number(hsnRate.rate_above_threshold);
    }

    const cessRate = hsnRate ? Number(hsnRate.cess_rate_pct ?? 0) : 0;

    let cgst = 0;
    let sgst = 0;
    let igst = 0;
    let cess = 0;

    if (isInterState) {
      igst = Math.round(taxableValue * gstRate) / 100;
    } else {
      cgst = Math.round(taxableValue * gstRate / 2) / 100;
      sgst = Math.round(taxableValue * gstRate / 2) / 100;
    }

    if (cessRate > 0) {
      cess = Math.round(taxableValue * cessRate) / 100;
    }

    lineItems.push({
      hsn_code: item.hsn_code,
      taxable_value: taxableValue,
      gst_rate_pct: gstRate,
      cgst,
      sgst,
      igst,
      cess,
      total_tax: cgst + sgst + igst + cess,
    });
  }

  const totals = lineItems.reduce(
    (acc, li) => ({
      taxable_value: acc.taxable_value + li.taxable_value,
      cgst: acc.cgst + li.cgst,
      sgst: acc.sgst + li.sgst,
      igst: acc.igst + li.igst,
      cess: acc.cess + li.cess,
      total_tax: acc.total_tax + li.total_tax,
    }),
    { taxable_value: 0, cgst: 0, sgst: 0, igst: 0, cess: 0, total_tax: 0 }
  );

  res.json({
    tax_estimate: {
      is_inter_state: isInterState,
      seller_state_code: sellerStateCode,
      buyer_state_code,
      line_items: lineItems,
      totals: {
        ...totals,
        total_with_tax: totals.taxable_value + totals.total_tax,
      },
    },
  });
}
