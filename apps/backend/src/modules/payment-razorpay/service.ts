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
import crypto from "crypto"

type RazorpayOptions = {
  key_id: string
  key_secret: string
  webhook_secret?: string
  auto_capture?: boolean
}

class RazorpayPaymentProviderService extends AbstractPaymentProvider<RazorpayOptions> {
  static identifier = "razorpay"

  protected logger_: Logger
  protected options_: RazorpayOptions

  static validateOptions(options: Record<any, any>) {
    if (!options.key_id) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Razorpay key_id is required"
      )
    }
    if (!options.key_secret) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Razorpay key_secret is required"
      )
    }
  }

  constructor(container: Record<string, unknown>, options: RazorpayOptions) {
    super(container, options)
    this.logger_ = container.logger as Logger
    this.options_ = options
  }

  private getAuthHeader(): string {
    return Buffer.from(
      `${this.options_.key_id}:${this.options_.key_secret}`
    ).toString("base64")
  }

  private async razorpayRequest(
    method: string,
    path: string,
    body?: Record<string, unknown>
  ): Promise<any> {
    const url = `https://api.razorpay.com/v1${path}`
    const headers: Record<string, string> = {
      Authorization: `Basic ${this.getAuthHeader()}`,
      "Content-Type": "application/json",
    }

    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      this.logger_.error(`Razorpay API error: ${JSON.stringify(err)}`)
      throw new MedusaError(
        MedusaError.Types.UNEXPECTED_STATE,
        `Razorpay API error: ${(err as any)?.error?.description || res.statusText}`
      )
    }

    return res.json()
  }

  private toSmallestUnit(amount: number | string, currency: string): number {
    const num = typeof amount === "string" ? parseFloat(amount) : Number(amount)
    const zeroDec = ["jpy", "krw", "vnd", "clp"]
    if (zeroDec.includes(currency.toLowerCase())) {
      return Math.round(num)
    }
    return Math.round(num * 100)
  }

  private fromSmallestUnit(amount: number, currency: string): number {
    const zeroDec = ["jpy", "krw", "vnd", "clp"]
    if (zeroDec.includes(currency.toLowerCase())) {
      return amount
    }
    return amount / 100
  }

  async initiatePayment(
    input: InitiatePaymentInput
  ): Promise<InitiatePaymentOutput> {
    const { amount, currency_code, context } = input
    const ctx = context as Record<string, any> | undefined

    const order = await this.razorpayRequest("POST", "/orders", {
      amount: this.toSmallestUnit(amount as number, currency_code),
      currency: currency_code.toUpperCase(),
      receipt: ctx?.session_id || `receipt_${Date.now()}`,
      notes: {
        session_id: ctx?.session_id || "",
      },
    })

    return {
      id: order.id,
      data: {
        id: order.id,
        razorpay_order_id: order.id,
        razorpay_key_id: this.options_.key_id,
        amount: order.amount,
        currency: order.currency,
        status: order.status,
      },
    }
  }

  async authorizePayment(
    input: AuthorizePaymentInput
  ): Promise<AuthorizePaymentOutput> {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
      (input.data?.client as Record<string, string>) || {}

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return { status: "error", data: input.data || {} }
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`
    const expectedSignature = crypto
      .createHmac("sha256", this.options_.key_secret)
      .update(body)
      .digest("hex")

    if (expectedSignature !== razorpay_signature) {
      this.logger_.warn("Razorpay signature verification failed")
      return { status: "error", data: input.data || {} }
    }

    const payment = await this.razorpayRequest(
      "GET",
      `/payments/${razorpay_payment_id}`
    )

    if (this.options_.auto_capture && payment.status === "authorized") {
      await this.razorpayRequest(
        "POST",
        `/payments/${razorpay_payment_id}/capture`,
        {
          amount: payment.amount,
          currency: payment.currency,
        }
      )
      return {
        status: "captured",
        data: {
          ...input.data,
          razorpay_payment_id,
          razorpay_order_id,
        },
      }
    }

    return {
      status: payment.status === "captured" ? "captured" : "authorized",
      data: {
        ...input.data,
        razorpay_payment_id,
        razorpay_order_id,
      },
    }
  }

  async capturePayment(
    input: CapturePaymentInput
  ): Promise<CapturePaymentOutput> {
    const paymentId = (input.data as any)?.razorpay_payment_id
    if (!paymentId) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Missing razorpay_payment_id"
      )
    }

    const payment = await this.razorpayRequest("GET", `/payments/${paymentId}`)

    if (payment.status === "captured") {
      return { data: input.data || {} }
    }

    await this.razorpayRequest("POST", `/payments/${paymentId}/capture`, {
      amount: payment.amount,
      currency: payment.currency,
    })

    return { data: input.data || {} }
  }

  async cancelPayment(
    input: CancelPaymentInput
  ): Promise<CancelPaymentOutput> {
    return { data: input.data || {} }
  }

  async deletePayment(
    input: DeletePaymentInput
  ): Promise<DeletePaymentOutput> {
    return { data: input.data || {} }
  }

  async getPaymentStatus(
    input: GetPaymentStatusInput
  ): Promise<GetPaymentStatusOutput> {
    const paymentId = (input.data as any)?.razorpay_payment_id
    if (!paymentId) {
      return { status: "pending" }
    }

    const payment = await this.razorpayRequest("GET", `/payments/${paymentId}`)

    switch (payment.status) {
      case "captured":
        return { status: "captured" }
      case "authorized":
        return { status: "authorized" }
      case "failed":
        return { status: "error" }
      case "refunded":
        return { status: "captured" }
      default:
        return { status: "pending" }
    }
  }

  async refundPayment(
    input: RefundPaymentInput
  ): Promise<RefundPaymentOutput> {
    const paymentId = (input.data as any)?.razorpay_payment_id
    if (!paymentId) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Missing razorpay_payment_id"
      )
    }

    await this.razorpayRequest("POST", `/payments/${paymentId}/refund`, {
      amount: this.toSmallestUnit(
        Number(input.amount),
        ((input.data as any)?.currency || "inr").toLowerCase()
      ),
    })

    return { data: input.data || {} }
  }

  async retrievePayment(
    input: RetrievePaymentInput
  ): Promise<RetrievePaymentOutput> {
    const paymentId = (input.data as any)?.razorpay_payment_id
    if (!paymentId) {
      return { data: input.data || {} }
    }

    const payment = await this.razorpayRequest("GET", `/payments/${paymentId}`)
    return {
      data: {
        ...input.data,
        provider_payment: payment,
      },
    }
  }

  async updatePayment(
    input: UpdatePaymentInput
  ): Promise<UpdatePaymentOutput> {
    return { data: input.data || {} }
  }

  async getWebhookActionAndData(
    payload: ProviderWebhookPayload["payload"]
  ): Promise<WebhookActionResult> {
    const { data, rawData, headers } = payload

    if (this.options_.webhook_secret && rawData && headers) {
      const signature =
        (headers as Record<string, string>)["x-razorpay-signature"]
      if (signature) {
        const expectedSignature = crypto
          .createHmac("sha256", this.options_.webhook_secret)
          .update(typeof rawData === "string" ? rawData : JSON.stringify(rawData))
          .digest("hex")

        if (expectedSignature !== signature) {
          this.logger_.warn("Razorpay webhook signature mismatch")
          return {
            action: "not_supported",
            data: { session_id: "", amount: new BigNumber(0) },
          }
        }
      }
    }

    const event = data as Record<string, any>
    const entity = event?.payload?.payment?.entity

    if (!entity?.notes?.session_id) {
      return {
        action: "not_supported",
        data: { session_id: "", amount: new BigNumber(0) },
      }
    }

    const sessionId = entity.notes.session_id
    const amount = new BigNumber(
      this.fromSmallestUnit(entity.amount, entity.currency.toLowerCase())
    )

    switch (event?.event) {
      case "payment.authorized":
        return {
          action: "authorized",
          data: { session_id: sessionId, amount },
        }
      case "payment.captured":
        return {
          action: "captured",
          data: { session_id: sessionId, amount },
        }
      case "payment.failed":
        return {
          action: "failed",
          data: { session_id: sessionId, amount },
        }
      case "refund.created":
      case "refund.processed":
        return {
          action: "not_supported",
          data: { session_id: sessionId, amount },
        }
      default:
        return {
          action: "not_supported",
          data: { session_id: "", amount: new BigNumber(0) },
        }
    }
  }
}

export default RazorpayPaymentProviderService
