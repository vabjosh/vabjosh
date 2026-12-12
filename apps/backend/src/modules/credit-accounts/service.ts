import { MedusaService } from "@medusajs/framework/utils";
import { CreditAccount, CreditTransaction } from "./models";

class CreditAccountsModuleService extends MedusaService({
  CreditAccount,
  CreditTransaction,
}) {}

export default CreditAccountsModuleService;
