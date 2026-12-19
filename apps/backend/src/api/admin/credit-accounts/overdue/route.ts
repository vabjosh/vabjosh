import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { CREDIT_ACCOUNTS_MODULE } from "../../../../modules/credit-accounts";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const creditService = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);

  const [accounts] = await creditService.listAndCountCreditAccounts(
    { is_active: true },
    { take: 1000 }
  );

  const now = new Date();
  const overdue: any[] = [];

  for (const account of accounts) {
    if (Number(account.balance_outstanding) <= 0) continue;

    const [transactions] = await creditService.listAndCountCreditTransactions(
      {
        credit_account_id: account.id,
        type: "invoice",
        paid_at: null,
      },
      { take: 100, order: { due_date: "ASC" } }
    );

    const overdueTransactions = transactions.filter(
      (t: any) => t.due_date && new Date(t.due_date) < now
    );

    if (overdueTransactions.length > 0) {
      const totalOverdue = overdueTransactions.reduce(
        (sum: number, t: any) => sum + Number(t.amount),
        0
      );
      overdue.push({
        account_id: account.id,
        company_id: account.company_id,
        total_outstanding: Number(account.balance_outstanding),
        total_overdue: totalOverdue,
        oldest_overdue_date: overdueTransactions[0]?.due_date,
        overdue_invoice_count: overdueTransactions.length,
        payment_terms_days: account.payment_terms_days,
      });
    }
  }

  res.json({ overdue_accounts: overdue, count: overdue.length });
}
