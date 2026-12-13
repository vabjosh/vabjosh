import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INDIA_TAX_MODULE } from "../../../../modules/india-tax";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);

  const filters: Record<string, unknown> = {};
  if (req.query.hsn_code) filters.hsn_code = req.query.hsn_code;
  if (req.query.is_active !== undefined) filters.is_active = req.query.is_active === "true";

  const [rates, count] = await service.listAndCountHsnTaxRates(
    filters,
    {
      order: { hsn_code: "ASC" },
      take: Number(req.query.limit ?? 50),
      skip: Number(req.query.offset ?? 0),
    }
  );

  res.json({ hsn_rates: rates, count });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);

  const rate = await service.createHsnTaxRates(req.body as any);

  res.status(201).json({ hsn_rate: rate });
}
