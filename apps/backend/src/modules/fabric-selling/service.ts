import { MedusaService } from "@medusajs/framework/utils";
import { FabricSellingConfig } from "./models/fabric-selling-config";

export default class FabricSellingModuleService extends MedusaService({
  FabricSellingConfig,
}) {}
