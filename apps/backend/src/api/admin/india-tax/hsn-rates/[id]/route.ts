import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INDIA_TAX_MODULE } from "../../../../../modules/india-tax";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);
  const rate = await service.retrieveHsnTaxRate(req.params.id);
  res.json({ hsn_rate: rate });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);
  const rate = await service.updateHsnTaxRates({ id: req.params.id, ...(req.body as any) });
  res.json({ hsn_rate: rate });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(INDIA_TAX_MODULE);
  await service.deleteHsnTaxRates(req.params.id);
  res.json({ id: req.params.id, deleted: true });
}
