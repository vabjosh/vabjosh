import {
  createWorkflow,
  WorkflowResponse,
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk";
import { MedusaError } from "@medusajs/framework/utils";
import { CREDIT_ACCOUNTS_MODULE } from "../../../modules/credit-accounts";

type RecordCreditPaymentInput = {
  credit_account_id: string;
  amount: number;
  reference_type?: string;
  reference_id?: string;
  invoice_number?: string;
  notes?: string;
};

const recordCreditPaymentStep = createStep(
  "record-credit-payment-step",
  async (input: RecordCreditPaymentInput, { container }) => {
    const creditService = container.resolve(CREDIT_ACCOUNTS_MODULE);
    const account = await creditService.retrieveCreditAccount(
      input.credit_account_id
    );

    if (!account.is_active) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Credit account is not active"
      );
    }

    if (input.amount <= 0) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Payment amount must be positive"
      );
    }

    const transaction = await creditService.createCreditTransactions({
      credit_account_id: input.credit_account_id,
      type: "payment",
      amount: input.amount,
      currency_code: account.currency_code,
      reference_type: input.reference_type || null,
      reference_id: input.reference_id || null,
      invoice_number: input.invoice_number || null,
      notes: input.notes || null,
      paid_at: new Date(),
    });

    const outstanding = Number(account.balance_outstanding);
    const limit = Number(account.credit_limit);
    const newOutstanding = Math.max(0, outstanding - input.amount);

    await creditService.updateCreditAccounts({
      id: input.credit_account_id,
      balance_outstanding: newOutstanding,
      balance_available: Math.max(0, limit - newOutstanding),
      last_payment_at: new Date(),
      overdue_since: newOutstanding <= 0 ? null : account.overdue_since,
    });

    return new StepResponse(
      { transaction, new_outstanding: newOutstanding },
      { transaction_id: transaction.id, previous_outstanding: outstanding }
    );
  },
  async (compensationData, { container }) => {
    if (!compensationData) return;
    const creditService = container.resolve(CREDIT_ACCOUNTS_MODULE);
    await creditService.deleteCreditTransactions(
      compensationData.transaction_id
    );
    const account = await creditService.retrieveCreditAccount(
      (compensationData as any).credit_account_id
    );
    if (account) {
      await creditService.updateCreditAccounts({
        id: account.id,
        balance_outstanding: compensationData.previous_outstanding,
        balance_available:
          Number(account.credit_limit) -
          compensationData.previous_outstanding,
      });
    }
  }
);

export const recordCreditPaymentWorkflow = createWorkflow(
  "record-credit-payment",
  (input: RecordCreditPaymentInput) => {
    const result = recordCreditPaymentStep(input);
    return new WorkflowResponse(result);
  }
);
