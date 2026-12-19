import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { CREDIT_ACCOUNTS_MODULE } from "../../../modules/credit-accounts";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const filters: Record<string, unknown> = {};
  if (req.query.company_id) filters.company_id = req.query.company_id;
  if (req.query.is_active !== undefined) filters.is_active = req.query.is_active === "true";

  const [accounts, count] = await service.listAndCountCreditAccounts(
    filters,
    {
      order: { created_at: "DESC" },
      take: Number(req.query.limit ?? 20),
      skip: Number(req.query.offset ?? 0),
    }
  );

  res.json({ credit_accounts: accounts, count });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const account = await service.createCreditAccounts({
    ...(req.body as any),
    balance_available: (req.body as any).credit_limit ?? 0,
  });

  res.status(201).json({ credit_account: account });
}
