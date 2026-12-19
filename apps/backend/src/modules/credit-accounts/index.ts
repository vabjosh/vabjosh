import { Module } from "@medusajs/framework/utils";
import CreditAccountsModuleService from "./service";

export const CREDIT_ACCOUNTS_MODULE = "credit_accounts";

export default Module(CREDIT_ACCOUNTS_MODULE, {
  service: CreditAccountsModuleService,
});
