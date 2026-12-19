import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { INDIA_TAX_MODULE } from "../../../../modules/india-tax";

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);

  const {
    hsn_code,
    item_price,
    quantity,
    seller_state_code,
    buyer_state_code,
  } = req.body as any;

  if (!hsn_code || item_price === undefined || !seller_state_code || !buyer_state_code) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "hsn_code, item_price, seller_state_code, and buyer_state_code are required"
    );
  }

  const rates = await service.listHsnTaxRates(
    { hsn_code, is_active: true },
    { order: { created_at: "DESC" }, take: 1 }
  );

  if (!rates.length) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `No active HSN rate found for code ${hsn_code}`
    );
  }

  const hsnRate = rates[0];
  const qty = Number(quantity ?? 1);
  const price = Number(item_price);
  const taxableValue = price * qty;

  let gstRate = Number(hsnRate.gst_rate_pct);

  if (hsnRate.price_threshold && hsnRate.rate_below_threshold !== null && hsnRate.rate_above_threshold !== null) {
    const threshold = Number(hsnRate.price_threshold);
    gstRate = price <= threshold
      ? Number(hsnRate.rate_below_threshold)
      : Number(hsnRate.rate_above_threshold);
  }

  const cessRate = Number(hsnRate.cess_rate_pct ?? 0);
  const isInterState = seller_state_code !== buyer_state_code;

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

  const totalTax = cgst + sgst + igst + cess;
  const totalWithTax = taxableValue + totalTax;

  res.json({
    tax_calculation: {
      hsn_code,
      taxable_value: taxableValue,
      gst_rate_pct: gstRate,
      cess_rate_pct: cessRate,
      is_inter_state: isInterState,
      cgst,
      sgst,
      igst,
      cess,
      total_tax: totalTax,
      total_with_tax: totalWithTax,
      seller_state_code,
      buyer_state_code,
    },
  });
}
