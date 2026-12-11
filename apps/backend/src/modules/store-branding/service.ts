import { MedusaService } from "@medusajs/framework/utils";
import { StoreBranding, StorePolicy } from "./models";

class StoreBrandingModuleService extends MedusaService({
  StoreBranding,
  StorePolicy,
}) {}

export default StoreBrandingModuleService;
