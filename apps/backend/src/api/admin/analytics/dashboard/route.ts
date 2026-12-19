import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";
import { INVOICING_MODULE } from "../../../../modules/invoicing";
import { CREDIT_ACCOUNTS_MODULE } from "../../../../modules/credit-accounts";
import { ORDER_TIMELINE_MODULE } from "../../../../modules/order-timeline";
import { RETURN_REQUESTS_MODULE } from "../../../../modules/return-requests";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const orderService = req.scope.resolve(Modules.ORDER);
  const customerService = req.scope.resolve(Modules.CUSTOMER);
  const productService = req.scope.resolve(Modules.PRODUCT);
  const invoicingService = req.scope.resolve(INVOICING_MODULE);
  const creditService = req.scope.resolve(CREDIT_ACCOUNTS_MODULE);
  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE);

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [
    [orders, orderCount],
    [recentOrders],
    [customers, customerCount],
    [products, productCount],
    [invoices, invoiceCount],
    [creditAccounts],
    [returnRequests, returnCount],
  ] = await Promise.all([
    orderService.listAndCountOrders({}, { take: 1 }),
    orderService.listAndCountOrders(
      { created_at: { $gte: thirtyDaysAgo.toISOString() } },
      { take: 1000 }
    ),
    customerService.listAndCountCustomers({}, { take: 1 }),
    productService.listAndCountProducts({}, { take: 1 }),
    invoicingService.listAndCountInvoices({}, { take: 1 }),
    creditService.listAndCountCreditAccounts({ is_active: true }, { take: 1000 }),
    returnService.listAndCountReturnRequests(
      { created_at: { $gte: thirtyDaysAgo.toISOString() } },
      { take: 1 }
    ),
  ]);

  const totalOutstanding = creditAccounts.reduce(
    (sum: number, a: any) => sum + Number(a.balance_outstanding || 0),
    0
  );

  const overdueAccounts = creditAccounts.filter(
    (a: any) => a.overdue_since != null
  ).length;

  const recentRevenue = recentOrders.reduce(
    (sum: number, o: any) => sum + Number(o.total || 0),
    0
  );

  res.json({
    dashboard: {
      overview: {
        total_orders: orderCount,
        total_customers: customerCount,
        total_products: productCount,
        total_invoices: invoiceCount,
      },
      last_30_days: {
        orders: recentOrders.length,
        revenue: recentRevenue,
        returns: returnCount,
      },
      credit: {
        active_accounts: creditAccounts.length,
        total_outstanding: totalOutstanding,
        overdue_accounts: overdueAccounts,
      },
      generated_at: now.toISOString(),
    },
  });
}
