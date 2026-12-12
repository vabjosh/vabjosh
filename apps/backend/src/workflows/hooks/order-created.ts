import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import { createOrderWorkflow } from "@medusajs/medusa/core-flows";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { COMPANY_MODULE } from "../../modules/company";
import { ORDER_TIMELINE_MODULE } from "../../modules/order-timeline";
import { CREDIT_ACCOUNTS_MODULE } from "../../modules/credit-accounts";

createOrderWorkflow.hooks.orderCreated(
  async ({ order }, { container }) => {
    const remoteLink = container.resolve(ContainerRegistrationKeys.LINK);
    const timelineService = container.resolve(ORDER_TIMELINE_MODULE);

    await timelineService.createOrderTimelineEvents({
      order_id: order.id,
      event_type: "order_placed",
      title: "Order placed",
      description: `Order ${order.display_id || order.id} created`,
      actor_type: order.customer_id ? "customer" : "system",
      actor_id: order.customer_id || null,
      metadata: {
        total: order.total,
        currency_code: order.currency_code,
      },
    });

    if (!order.metadata?.company_id) {
      return new StepResponse(undefined, null);
    }

    await remoteLink.create({
      [Modules.ORDER]: {
        order_id: order.id,
      },
      [COMPANY_MODULE]: {
        company_id: order.metadata?.company_id,
      },
    });

    if (order.metadata?.payment_method === "credit_terms") {
      try {
        const creditService = container.resolve(CREDIT_ACCOUNTS_MODULE);
        const accounts = await creditService.listCreditAccounts({
          company_id: order.metadata.company_id as string,
          is_active: true,
        });
        const account = accounts[0];

        if (account) {
          await creditService.createCreditTransactions({
            credit_account_id: account.id,
            type: "invoice",
            amount: order.total,
            reference_type: "order",
            reference_id: order.id,
            notes: `Order ${order.display_id || order.id}`,
          });

          const currentOutstanding = Number(account.balance_outstanding) || 0;
          const currentAvailable = Number(account.balance_available) || 0;
          const orderTotal = Number(order.total) || 0;

          await creditService.updateCreditAccounts({
            id: account.id,
            balance_outstanding: currentOutstanding + orderTotal,
            balance_available: currentAvailable - orderTotal,
          });

          await timelineService.createOrderTimelineEvents({
            order_id: order.id,
            event_type: "credit_charged",
            title: "Credit account charged",
            description: `${order.currency_code} ${orderTotal} charged to credit account`,
            actor_type: "system",
            metadata: {
              credit_account_id: account.id,
              amount: orderTotal,
            },
          });
        }
      } catch {
        // credit module may not have matching account
      }
    }

    return new StepResponse(undefined, order.id);
  },
  async (orderId: string | null, { container }) => {
    if (!orderId) {
      return;
    }

    const remoteLink = container.resolve(ContainerRegistrationKeys.LINK);

    await remoteLink.dismiss({
      [Modules.ORDER]: {
        order_id: orderId,
      },
    });
  }
);
