import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { PIN_SERVICEABILITY_MODULE } from "../../../../modules/pin-serviceability";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PIN_SERVICEABILITY_MODULE);

  const results = await service.listPinServiceabilities({
    pincode: req.params.pincode,
  });

  if (!results.length) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Pincode ${req.params.pincode} not found`
    );
  }

  res.json({ pincode: results[0] });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(PIN_SERVICEABILITY_MODULE);

  const results = await service.listPinServiceabilities({
    pincode: req.params.pincode,
  });

  if (!results.length) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Pincode ${req.params.pincode} not found`
    );
  }

  const updated = await service.updatePinServiceabilities({
    id: results[0].id,
    ...(req.body as any),
  });

  res.json({ pincode: updated });
}
