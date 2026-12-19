import { Module } from "@medusajs/framework/utils";
import ExchangeRateModuleService from "./service";

export const EXCHANGE_RATES_MODULE = "exchangeRates";

export default Module(EXCHANGE_RATES_MODULE, {
  service: ExchangeRateModuleService,
});
