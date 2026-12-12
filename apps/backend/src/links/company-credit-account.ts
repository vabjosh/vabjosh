import { defineLink } from "@medusajs/framework/utils";
import CompanyModule from "../modules/company";
import CreditAccountsModule from "../modules/credit-accounts";

export default defineLink(
  CompanyModule.linkable.company,
  CreditAccountsModule.linkable.creditAccount
);
