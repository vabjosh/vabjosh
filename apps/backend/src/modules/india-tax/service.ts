import { MedusaService } from "@medusajs/framework/utils";
import { HsnTaxRate, GstStateCode } from "./models";

class IndiaTaxModuleService extends MedusaService({
  HsnTaxRate,
  GstStateCode,
}) {}

export default IndiaTaxModuleService;
