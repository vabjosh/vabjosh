import { MedusaService } from "@medusajs/framework/utils";
import { IndiaProductDeclaration } from "./models/india-product-declaration";

export default class IndiaDeclarationsModuleService extends MedusaService({
  IndiaProductDeclaration,
}) {}
