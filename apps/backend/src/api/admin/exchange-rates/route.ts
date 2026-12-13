import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { EXCHANGE_RATES_MODULE } from "../../../modules/exchange-rates";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const exchangeRateService = req.scope.resolve(EXCHANGE_RATES_MODULE);

  const [rates, count] = await exchangeRateService.listAndCountExchangeRates(
    { is_active: true },
    { order: { fetched_at: "DESC" } }
  );

  res.json({ exchange_rates: rates, count });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const exchangeRateService = req.scope.resolve(EXCHANGE_RATES_MODULE);

  const rate = await exchangeRateService.createExchangeRates(req.body as any);

  res.status(201).json({ exchange_rate: rate });
};
