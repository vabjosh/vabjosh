import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { PIN_SERVICEABILITY_MODULE } from "../../../modules/pin-serviceability";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const { pincode } = req.query;

  if (!pincode) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "pincode query parameter is required"
    );
  }

  const service = req.scope.resolve(PIN_SERVICEABILITY_MODULE);

  const results = await service.listPinServiceabilities({
    pincode: String(pincode),
  });

  if (!results.length) {
    res.json({
      serviceability: {
        pincode,
        is_serviceable: false,
        cod_available: false,
        message: "This pincode is not currently serviceable",
      },
    });
    return;
  }

  const pin = results[0];

  res.json({
    serviceability: {
      pincode: pin.pincode,
      city: pin.city,
      state: pin.state,
      is_serviceable: pin.is_serviceable,
      cod_available: pin.cod_available,
      cod_limit: pin.cod_available ? Number(pin.cod_limit) : 0,
      prepaid_available: pin.prepaid_available,
      estimated_delivery_days: pin.estimated_delivery_days,
      zone: pin.zone,
    },
  });
}
