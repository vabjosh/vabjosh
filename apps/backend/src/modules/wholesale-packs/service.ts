import { MedusaService } from "@medusajs/framework/utils";
import { WholesalePack } from "./models/wholesale-pack";
import { PackLine } from "./models/pack-line";

export default class WholesalePackModuleService extends MedusaService({
  WholesalePack,
  PackLine,
}) {}
