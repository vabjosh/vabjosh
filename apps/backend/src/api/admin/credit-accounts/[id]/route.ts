import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { CREDIT_ACCOUNTS_MODULE } from "../../../../modules/credit-accounts";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const account = await service.retrieveCreditAccount(
    req.params.id,
    { relations: ["transactions"] }
  );

  res.json({ credit_account: account });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const account = await service.updateCreditAccounts({
    id: req.params.id,
    ...(req.body as any),
  });

  res.json({ credit_account: account });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  await service.deleteCreditAccounts(req.params.id);

  res.json({ id: req.params.id, deleted: true });
}
