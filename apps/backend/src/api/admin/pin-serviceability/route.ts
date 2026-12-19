import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { PIN_SERVICEABILITY_MODULE } from "../../../modules/pin-serviceability";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PIN_SERVICEABILITY_MODULE);

  const filters: Record<string, unknown> = {};
  if (req.query.pincode) filters.pincode = req.query.pincode;
  if (req.query.state) filters.state = req.query.state;
  if (req.query.is_serviceable !== undefined) filters.is_serviceable = req.query.is_serviceable === "true";
  if (req.query.cod_available !== undefined) filters.cod_available = req.query.cod_available === "true";

  const [pincodes, count] = await service.listAndCountPinServiceabilities(
    filters,
    {
      order: { pincode: "ASC" },
      take: Number(req.query.limit ?? 50),
      skip: Number(req.query.offset ?? 0),
    }
  );

  res.json({ pincodes, count });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PIN_SERVICEABILITY_MODULE);

  const items: any[] = Array.isArray(req.body as any) ? (req.body as any) : [req.body];
  const results: any[] = [];

  for (const item of items) {
    const result = await service.createPinServiceabilities(item);
    results.push(result);
  }

  res.status(201).json({ pincodes: results.length === 1 ? results[0] : results });
}
