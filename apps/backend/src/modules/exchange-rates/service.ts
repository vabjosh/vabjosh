import { MedusaService } from "@medusajs/framework/utils";
import { ExchangeRate, RateSnapshot } from "./models";

class ExchangeRateModuleService extends MedusaService({
  ExchangeRate,
  RateSnapshot,
}) {}

export default ExchangeRateModuleService;
