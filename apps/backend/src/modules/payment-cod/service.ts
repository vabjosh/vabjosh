import {
  AbstractPaymentProvider,
  BigNumber,
  MedusaError,
} from "@medusajs/framework/utils"
import type {
  InitiatePaymentInput,
  InitiatePaymentOutput,
  AuthorizePaymentInput,
  AuthorizePaymentOutput,
  CapturePaymentInput,
  CapturePaymentOutput,
  CancelPaymentInput,
  CancelPaymentOutput,
  DeletePaymentInput,
  DeletePaymentOutput,
  GetPaymentStatusInput,
  GetPaymentStatusOutput,
  RefundPaymentInput,
  RefundPaymentOutput,
  RetrievePaymentInput,
  RetrievePaymentOutput,
  UpdatePaymentInput,
  UpdatePaymentOutput,
  ProviderWebhookPayload,
  WebhookActionResult,
  Logger,
} from "@medusajs/framework/types"

type CodOptions = {
  max_amount?: number
  min_amount?: number
  cod_fee?: number
  cod_fee_percentage?: number
  allowed_currencies?: string[]
}

class CodPaymentProviderService extends AbstractPaymentProvider<CodOptions> {
  static identifier = "cod"

  protected logger_: Logger
  protected options_: CodOptions

  constructor(container: Record<string, unknown>, options: CodOptions) {
    super(container, options)
    this.logger_ = container.logger as Logger
    this.options_ = {
      max_amount: 50000,
      min_amount: 0,
      cod_fee: 0,
      cod_fee_percentage: 0,
      allowed_currencies: ["inr"],
      ...options,
    }
  }

  async initiatePayment(
    input: InitiatePaymentInput
  ): Promise<InitiatePaymentOutput> {
    const { amount: rawAmount, currency_code, context } = input
    const amount = Number(rawAmount)

    if (
      this.options_.allowed_currencies &&
      !this.options_.allowed_currencies.includes(currency_code.toLowerCase())
    ) {
      throw new MedusaError(
        MedusaError.Types.NOT_ALLOWED,
        `COD is not available for ${currency_code.toUpperCase()}`
      )
    }

    if (this.options_.max_amount && amount > this.options_.max_amount) {
      throw new MedusaError(
        MedusaError.Types.NOT_ALLOWED,
        `Order amount exceeds COD limit of ${this.options_.max_amount}`
      )
    }

    if (this.options_.min_amount && amount < this.options_.min_amount) {
      throw new MedusaError(
        MedusaError.Types.NOT_ALLOWED,
        `Order amount below COD minimum of ${this.options_.min_amount}`
      )
    }

    let codFee = this.options_.cod_fee || 0
    if (this.options_.cod_fee_percentage) {
      codFee += Math.round(amount * this.options_.cod_fee_percentage) / 100
    }

    const sessionId = `cod_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`

    return {
      id: sessionId,
      data: {
        id: sessionId,
        cod_fee: codFee,
        amount,
        currency_code,
        status: "pending",
      },
    }
  }

  async authorizePayment(
    input: AuthorizePaymentInput
  ): Promise<AuthorizePaymentOutput> {
    return {
      status: "authorized",
      data: {
        ...input.data,
        authorized_at: new Date().toISOString(),
      },
    }
  }

  async capturePayment(
    input: CapturePaymentInput
  ): Promise<CapturePaymentOutput> {
    return {
      data: {
        ...input.data,
        captured_at: new Date().toISOString(),
        capture_method: "cod_collected",
      },
    }
  }

  async cancelPayment(
    input: CancelPaymentInput
  ): Promise<CancelPaymentOutput> {
    return {
      data: {
        ...input.data,
        cancelled_at: new Date().toISOString(),
      },
    }
  }

  async deletePayment(
    input: DeletePaymentInput
  ): Promise<DeletePaymentOutput> {
    return { data: input.data || {} }
  }

  async getPaymentStatus(
    input: GetPaymentStatusInput
  ): Promise<GetPaymentStatusOutput> {
    const data = input.data as Record<string, any>
    if (data?.captured_at) return { status: "captured" }
    if (data?.cancelled_at) return { status: "canceled" }
    if (data?.authorized_at) return { status: "authorized" }
    return { status: "pending" }
  }

  async refundPayment(
    input: RefundPaymentInput
  ): Promise<RefundPaymentOutput> {
    return {
      data: {
        ...input.data,
        refund_amount: input.amount,
        refunded_at: new Date().toISOString(),
        refund_method: "bank_transfer",
      },
    }
  }

  async retrievePayment(
    input: RetrievePaymentInput
  ): Promise<RetrievePaymentOutput> {
    return { data: input.data || {} }
  }

  async updatePayment(
    input: UpdatePaymentInput
  ): Promise<UpdatePaymentOutput> {
    return { data: input.data || {} }
  }

  async getWebhookActionAndData(
    payload: ProviderWebhookPayload["payload"]
  ): Promise<WebhookActionResult> {
    return {
      action: "not_supported",
      data: { session_id: "", amount: new BigNumber(0) },
    }
  }
}

export default CodPaymentProviderService
