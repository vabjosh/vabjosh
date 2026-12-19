import { MedusaService } from "@medusajs/framework/utils";
import { BusinessVerification, VerificationDocument } from "./models";

class BusinessVerificationModuleService extends MedusaService({
  BusinessVerification,
  VerificationDocument,
}) {}

export default BusinessVerificationModuleService;
