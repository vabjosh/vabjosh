import { MedusaService } from "@medusajs/framework/utils";
import { Invoice } from "./models/invoice";
import { InvoiceLineItem } from "./models/invoice-line-item";
import { InvoiceSequence } from "./models/invoice-sequence";

class InvoicingModuleService extends MedusaService({
  Invoice,
  InvoiceLineItem,
  InvoiceSequence,
}) {}

export default InvoicingModuleService;
