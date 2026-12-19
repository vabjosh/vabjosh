import {
  createWorkflow,
  WorkflowResponse,
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk";
import { INVOICING_MODULE } from "../../../modules/invoicing";

type GenerateInvoiceInput = {
  order_id: string;
  order_data: {
    items: Array<{
      id: string;
      title: string;
      variant_title?: string;
      sku?: string;
      quantity: number;
      unit_price: number;
      subtotal: number;
      tax_total: number;
      total: number;
      metadata?: Record<string, any>;
    }>;
    currency_code: string;
    subtotal: number;
    discount_total: number;
    shipping_total: number;
    tax_total: number;
    total: number;
    customer_id?: string;
    company_id?: string;
    shipping_address?: {
      first_name?: string;
      last_name?: string;
      company?: string;
      address_1?: string;
      city?: string;
      province?: string;
      postal_code?: string;
      country_code?: string;
    };
    metadata?: Record<string, any>;
  };
  seller_gstin?: string;
  seller_state_code?: string;
  seller_name?: string;
  seller_address?: string;
  buyer_gstin?: string;
  buyer_state_code?: string;
};

const generateInvoiceStep = createStep(
  "generate-invoice-step",
  async (input: GenerateInvoiceInput, { container }) => {
    const invoicingService = container.resolve(INVOICING_MODULE);
    const { order_id, order_data, ...taxInfo } = input;

    const fy = getFinancialYear();
    const [sequences] = await invoicingService.listAndCountInvoiceSequences(
      { financial_year: fy },
      { take: 1 }
    );

    let seq = sequences[0];
    if (!seq) {
      seq = await invoicingService.createInvoiceSequences({
        financial_year: fy,
        prefix: "INV",
        last_number: 0,
      });
    }

    const nextNum = seq.last_number + 1;
    await invoicingService.updateInvoiceSequences({
      id: seq.id,
      last_number: nextNum,
    });

    const invoiceNumber = `INV/${fy}/${String(nextNum).padStart(6, "0")}`;
    const isInterState =
      taxInfo.seller_state_code &&
      taxInfo.buyer_state_code &&
      taxInfo.seller_state_code !== taxInfo.buyer_state_code;

    const invoice = await invoicingService.createInvoices({
      invoice_number: invoiceNumber,
      invoice_type: "tax_invoice",
      status: "issued",
      order_id,
      company_id: order_data.company_id || null,
      customer_id: order_data.customer_id || null,
      currency_code: order_data.currency_code,
      subtotal: order_data.subtotal,
      discount_total: order_data.discount_total,
      shipping_total: order_data.shipping_total,
      tax_total: order_data.tax_total,
      grand_total: order_data.total,
      amount_due: order_data.total,
      is_inter_state: !!isInterState,
      issue_date: new Date(),
      seller_gstin: taxInfo.seller_gstin || process.env.SELLER_GSTIN || null,
      seller_state_code: taxInfo.seller_state_code || process.env.SELLER_STATE_CODE || null,
      seller_name: taxInfo.seller_name || process.env.SELLER_NAME || null,
      seller_address: taxInfo.seller_address || process.env.SELLER_ADDRESS || null,
      buyer_gstin: taxInfo.buyer_gstin || null,
      buyer_state_code: taxInfo.buyer_state_code || null,
      buyer_name: order_data.shipping_address
        ? `${order_data.shipping_address.first_name || ""} ${order_data.shipping_address.last_name || ""}`.trim()
        : null,
      buyer_address: order_data.shipping_address
        ? [
            order_data.shipping_address.address_1,
            order_data.shipping_address.city,
            order_data.shipping_address.province,
            order_data.shipping_address.postal_code,
          ]
            .filter(Boolean)
            .join(", ")
        : null,
      place_of_supply: taxInfo.buyer_state_code || null,
    });

    for (const item of order_data.items) {
      const hsnCode = item.metadata?.hsn_code || null;
      const taxableValue = item.subtotal - (item.metadata?.discount || 0);
      const taxRate = taxableValue > 0 ? (item.tax_total / taxableValue) * 100 : 0;

      await invoicingService.createInvoiceLineItems({
        invoice_id: invoice.id,
        line_item_id: item.id,
        product_title: item.title,
        variant_title: item.variant_title || null,
        sku: item.sku || null,
        hsn_code: hsnCode,
        quantity: item.quantity,
        unit_price: item.unit_price,
        taxable_value: taxableValue,
        cgst_rate: !isInterState ? taxRate / 2 : 0,
        cgst_amount: !isInterState ? item.tax_total / 2 : 0,
        sgst_rate: !isInterState ? taxRate / 2 : 0,
        sgst_amount: !isInterState ? item.tax_total / 2 : 0,
        igst_rate: isInterState ? taxRate : 0,
        igst_amount: isInterState ? item.tax_total : 0,
        total: item.total,
      });
    }

    return new StepResponse(invoice, invoice.id);
  },
  async (invoiceId, { container }) => {
    if (!invoiceId) return;
    const invoicingService = container.resolve(INVOICING_MODULE);
    await invoicingService.deleteInvoices(invoiceId);
  }
);

export const generateInvoiceWorkflow = createWorkflow(
  "generate-invoice",
  (input: GenerateInvoiceInput) => {
    const invoice = generateInvoiceStep(input);
    return new WorkflowResponse(invoice);
  }
);

function getFinancialYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  if (month >= 4) {
    return `${year}-${(year + 1).toString().slice(-2)}`;
  }
  return `${year - 1}-${year.toString().slice(-2)}`;
}
