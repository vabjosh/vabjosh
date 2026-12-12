import { MedusaService } from "@medusajs/framework/utils"
import {
  VolumePricingRule,
  WholesalePricingTier,
  PricingOverride,
} from "./models"

class PricingRulesModuleService extends MedusaService({
  VolumePricingRule,
  WholesalePricingTier,
  PricingOverride,
}) {}

export default PricingRulesModuleService
