import { defineLink } from "@medusajs/framework/utils";
import CompanyModule from "../modules/company";
import PurchaseOrdersModule from "../modules/purchase-orders";

export default defineLink(
  CompanyModule.linkable.company,
  {
    linkable: PurchaseOrdersModule.linkable.purchaseOrder,
    isList: true,
  }
);
