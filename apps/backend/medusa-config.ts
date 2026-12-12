import { QUOTE_MODULE } from "./src/modules/quote";
import { APPROVAL_MODULE } from "./src/modules/approval";
import { COMPANY_MODULE } from "./src/modules/company";
import { STORE_BRANDING_MODULE } from "./src/modules/store-branding";
import { EXCHANGE_RATES_MODULE } from "./src/modules/exchange-rates";
import { TEXTILE_ATTRIBUTES_MODULE } from "./src/modules/textile-attributes";
import { SIZE_CHARTS_MODULE } from "./src/modules/size-charts";
import { INDIA_DECLARATIONS_MODULE } from "./src/modules/india-declarations";
import { WHOLESALE_PACKS_MODULE } from "./src/modules/wholesale-packs";
import { FABRIC_SELLING_MODULE } from "./src/modules/fabric-selling";
import { DYE_LOT_BATCH_MODULE } from "./src/modules/dye-lot-batch";
import { INVENTORY_MOVEMENTS_MODULE } from "./src/modules/inventory-movements";
import { PRICING_RULES_MODULE } from "./src/modules/pricing-rules";
import { CONSENT_MANAGEMENT_MODULE } from "./src/modules/consent-management";
import { BUSINESS_VERIFICATION_MODULE } from "./src/modules/business-verification";
import { CREDIT_ACCOUNTS_MODULE } from "./src/modules/credit-accounts";
import { PURCHASE_ORDERS_MODULE } from "./src/modules/purchase-orders";
import { INDIA_TAX_MODULE } from "./src/modules/india-tax";
import { PIN_SERVICEABILITY_MODULE } from "./src/modules/pin-serviceability";
import { CART_RULES_MODULE } from "./src/modules/cart-rules";
import { ORDER_TIMELINE_MODULE } from "./src/modules/order-timeline";
import { SHIPMENT_TRACKING_MODULE } from "./src/modules/shipment-tracking";
import { RETURN_REQUESTS_MODULE } from "./src/modules/return-requests";
import { loadEnv, defineConfig, Modules } from "@medusajs/framework/utils";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

const redisUrl = process.env.REDIS_URL;

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    },
  },
  modules: {
    [COMPANY_MODULE]: {
      resolve: "./modules/company",
    },
    [QUOTE_MODULE]: {
      resolve: "./modules/quote",
    },
    [APPROVAL_MODULE]: {
      resolve: "./modules/approval",
    },
    [STORE_BRANDING_MODULE]: {
      resolve: "./modules/store-branding",
    },
    [EXCHANGE_RATES_MODULE]: {
      resolve: "./modules/exchange-rates",
    },
    [TEXTILE_ATTRIBUTES_MODULE]: {
      resolve: "./modules/textile-attributes",
    },
    [SIZE_CHARTS_MODULE]: {
      resolve: "./modules/size-charts",
    },
    [INDIA_DECLARATIONS_MODULE]: {
      resolve: "./modules/india-declarations",
    },
    [WHOLESALE_PACKS_MODULE]: {
      resolve: "./modules/wholesale-packs",
    },
    [FABRIC_SELLING_MODULE]: {
      resolve: "./modules/fabric-selling",
    },
    [DYE_LOT_BATCH_MODULE]: {
      resolve: "./modules/dye-lot-batch",
    },
    [INVENTORY_MOVEMENTS_MODULE]: {
      resolve: "./modules/inventory-movements",
    },
    [PRICING_RULES_MODULE]: {
      resolve: "./modules/pricing-rules",
    },
    [CONSENT_MANAGEMENT_MODULE]: {
      resolve: "./modules/consent-management",
    },
    [BUSINESS_VERIFICATION_MODULE]: {
      resolve: "./modules/business-verification",
    },
    [CREDIT_ACCOUNTS_MODULE]: {
      resolve: "./modules/credit-accounts",
    },
    [PURCHASE_ORDERS_MODULE]: {
      resolve: "./modules/purchase-orders",
    },
    [INDIA_TAX_MODULE]: {
      resolve: "./modules/india-tax",
    },
    [PIN_SERVICEABILITY_MODULE]: {
      resolve: "./modules/pin-serviceability",
    },
    [CART_RULES_MODULE]: {
      resolve: "./modules/cart-rules",
    },
    [ORDER_TIMELINE_MODULE]: {
      resolve: "./modules/order-timeline",
    },
    [SHIPMENT_TRACKING_MODULE]: {
      resolve: "./modules/shipment-tracking",
    },
    [RETURN_REQUESTS_MODULE]: {
      resolve: "./modules/return-requests",
    },
    [Modules.CACHE]: {
      resolve: "@medusajs/medusa/cache-redis",
      options: { redisUrl },
    },
    [Modules.EVENT_BUS]: {
      resolve: "@medusajs/medusa/event-bus-redis",
      options: { redisUrl },
    },
    [Modules.WORKFLOW_ENGINE]: {
      resolve: "@medusajs/medusa/workflow-engine-redis",
      options: {
        redis: { redisUrl },
      },
    },
  },
});
