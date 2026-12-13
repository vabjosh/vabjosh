import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { CREDIT_ACCOUNTS_MODULE } from "../../../../../modules/credit-accounts";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const filters: Record<string, unknown> = {
    credit_account_id: req.params.id,
  };
  if (req.query.type) filters.type = req.query.type;

  const [transactions, count] = await service.listAndCountCreditTransactions(
    filters,
    {
      order: { created_at: "DESC" },
      take: Number(req.query.limit ?? 50),
      skip: Number(req.query.offset ?? 0),
    }
  );

  res.json({ transactions, count });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const account = await service.retrieveCreditAccount(req.params.id);

  const { type, amount, ...rest } = req.body as any;

  const transaction = await service.createCreditTransactions({
    credit_account_id: req.params.id,
    type,
    amount,
    currency_code: account.currency_code,
    ...rest,
  });

  const numAmount = Number(amount);
  const outstanding = Number(account.balance_outstanding);
  const available = Number(account.balance_available);

  let newOutstanding = outstanding;
  let newAvailable = available;

  if (type === "invoice" || type === "debit_note") {
    newOutstanding = outstanding + numAmount;
    newAvailable = available - numAmount;
  } else if (type === "payment" || type === "credit_note" || type === "tds_deduction") {
    newOutstanding = outstanding - numAmount;
    newAvailable = available + numAmount;
  }

  await service.updateCreditAccounts({
    id: req.params.id,
    balance_outstanding: newOutstanding,
    balance_available: newAvailable,
    ...(type === "payment" ? { last_payment_at: new Date().toISOString() } : {}),
  });

  res.status(201).json({ transaction });
}
