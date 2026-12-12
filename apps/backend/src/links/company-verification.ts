import { defineLink } from "@medusajs/framework/utils";
import CompanyModule from "../modules/company";
import BusinessVerificationModule from "../modules/business-verification";

export default defineLink(
  CompanyModule.linkable.company,
  {
    linkable: BusinessVerificationModule.linkable.businessVerification,
    isList: true,
  }
);
