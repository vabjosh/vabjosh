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

type PayPalOptions = {
  client_id: string
  client_secret: string
  sandbox?: boolean
  webhook_id?: string
}

class PayPalPaymentProviderService extends AbstractPaymentProvider<PayPalOptions> {
  static identifier = "paypal"

  protected logger_: Logger
  protected options_: PayPalOptions
  private accessToken_: string | null = null
  private tokenExpiry_: number = 0

  static validateOptions(options: Record<any, any>) {
    if (!options.client_id) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "PayPal client_id is required"
      )
    }
    if (!options.client_secret) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "PayPal client_secret is required"
      )
    }
  }

  constructor(container: Record<string, unknown>, options: PayPalOptions) {
    super(container, options)
    this.logger_ = container.logger as Logger
    this.options_ = options
  }

  private get baseUrl(): string {
    return this.options_.sandbox !== false
      ? "https://api-m.sandbox.paypal.com"
      : "https://api-m.paypal.com"
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken_ && Date.now() < this.tokenExpiry_) {
      return this.accessToken_
    }

    const auth = Buffer.from(
      `${this.options_.client_id}:${this.options_.client_secret}`
    ).toString("base64")

    const res = await fetch(`${this.baseUrl}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    })

    if (!res.ok) {
      throw new MedusaError(
        MedusaError.Types.UNEXPECTED_STATE,
        "Failed to get PayPal access token"
      )
    }

    const data = await res.json()
    this.accessToken_ = (data as any).access_token
    this.tokenExpiry_ = Date.now() + ((data as any).expires_in - 60) * 1000
    return this.accessToken_!
  }

  private async paypalRequest(
    method: string,
    path: string,
    body?: Record<string, unknown>
  ): Promise<any> {
    const token = await this.getAccessToken()
    const res = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      this.logger_.error(`PayPal API error: ${JSON.stringify(err)}`)
      throw new MedusaError(
        MedusaError.Types.UNEXPECTED_STATE,
        `PayPal API error: ${(err as any)?.message || res.statusText}`
      )
    }

    if (res.status === 204) return {}
    return res.json()
  }

  async initiatePayment(
    input: InitiatePaymentInput
  ): Promise<InitiatePaymentOutput> {
    const { amount, currency_code, context } = input
    const ctx = context as Record<string, any> | undefined

    const order = await this.paypalRequest("POST", "/v2/checkout/orders", {
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: currency_code.toUpperCase(),
            value: Number(amount).toFixed(2),
          },
          custom_id: ctx?.session_id || "",
        },
      ],
      payment_source: {
        paypal: {
          experience_context: {
            return_url: `${process.env.STORE_CORS || "http://localhost:8000"}/checkout/payment/success`,
            cancel_url: `${process.env.STORE_CORS || "http://localhost:8000"}/checkout/payment/cancel`,
          },
        },
      },
    })

    const approveLink = order.links?.find(
      (l: any) => l.rel === "approve"
    )?.href

    return {
      id: order.id,
      data: {
        id: order.id,
        paypal_order_id: order.id,
        approve_url: approveLink || null,
        status: order.status,
      },
    }
  }

  async authorizePayment(
    input: AuthorizePaymentInput
  ): Promise<AuthorizePaymentOutput> {
    const orderId = (input.data as any)?.paypal_order_id
    if (!orderId) {
      return { status: "error", data: input.data || {} }
    }

    const order = await this.paypalRequest(
      "GET",
      `/v2/checkout/orders/${orderId}`
    )

    if (order.status === "COMPLETED") {
      return {
        status: "captured",
        data: {
          ...input.data,
          paypal_capture_id:
            order.purchase_units?.[0]?.payments?.captures?.[0]?.id,
        },
      }
    }

    if (order.status === "APPROVED") {
      const captured = await this.paypalRequest(
        "POST",
        `/v2/checkout/orders/${orderId}/capture`
      )
      return {
        status: "captured",
        data: {
          ...input.data,
          paypal_capture_id:
            captured.purchase_units?.[0]?.payments?.captures?.[0]?.id,
        },
      }
    }

    return {
      status: "pending",
      data: input.data || {},
    }
  }

  async capturePayment(
    input: CapturePaymentInput
  ): Promise<CapturePaymentOutput> {
    const orderId = (input.data as any)?.paypal_order_id
    if (!orderId) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Missing paypal_order_id"
      )
    }

    const order = await this.paypalRequest(
      "GET",
      `/v2/checkout/orders/${orderId}`
    )

    if (order.status === "COMPLETED") {
      return { data: input.data || {} }
    }

    const captured = await this.paypalRequest(
      "POST",
      `/v2/checkout/orders/${orderId}/capture`
    )

    return {
      data: {
        ...input.data,
        paypal_capture_id:
          captured.purchase_units?.[0]?.payments?.captures?.[0]?.id,
      },
    }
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
    const orderId = (input.data as any)?.paypal_order_id
    if (!orderId) {
      return { status: "pending" }
    }

    const order = await this.paypalRequest(
      "GET",
      `/v2/checkout/orders/${orderId}`
    )

    switch (order.status) {
      case "COMPLETED":
        return { status: "captured" }
      case "APPROVED":
        return { status: "authorized" }
      case "VOIDED":
        return { status: "canceled" }
      default:
        return { status: "pending" }
    }
  }

  async refundPayment(
    input: RefundPaymentInput
  ): Promise<RefundPaymentOutput> {
    const captureId = (input.data as any)?.paypal_capture_id
    if (!captureId) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Missing paypal_capture_id for refund"
      )
    }

    await this.paypalRequest(
      "POST",
      `/v2/payments/captures/${captureId}/refund`,
      {
        amount: {
          currency_code: ((input.data as any)?.currency || "USD").toUpperCase(),
          value: Number(input.amount).toFixed(2),
        },
      }
    )

    return { data: input.data || {} }
  }

  async retrievePayment(
    input: RetrievePaymentInput
  ): Promise<RetrievePaymentOutput> {
    const orderId = (input.data as any)?.paypal_order_id
    if (!orderId) {
      return { data: input.data || {} }
    }

    const order = await this.paypalRequest(
      "GET",
      `/v2/checkout/orders/${orderId}`
    )
    return { data: { ...input.data, provider_order: order } }
  }

  async updatePayment(
    input: UpdatePaymentInput
  ): Promise<UpdatePaymentOutput> {
    return { data: input.data || {} }
  }

  async getWebhookActionAndData(
    payload: ProviderWebhookPayload["payload"]
  ): Promise<WebhookActionResult> {
    const event = payload.data as Record<string, any>
    const resource = event?.resource

    if (!resource?.custom_id) {
      return {
        action: "not_supported",
        data: { session_id: "", amount: new BigNumber(0) },
      }
    }

    const sessionId = resource.custom_id
    const amount = new BigNumber(
      parseFloat(resource?.amount?.value || resource?.seller_receivable_breakdown?.gross_amount?.value || "0")
    )

    switch (event?.event_type) {
      case "CHECKOUT.ORDER.APPROVED":
        return {
          action: "authorized",
          data: { session_id: sessionId, amount },
        }
      case "PAYMENT.CAPTURE.COMPLETED":
        return {
          action: "captured",
          data: { session_id: sessionId, amount },
        }
      case "PAYMENT.CAPTURE.DENIED":
        return {
          action: "failed",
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

export default PayPalPaymentProviderService
