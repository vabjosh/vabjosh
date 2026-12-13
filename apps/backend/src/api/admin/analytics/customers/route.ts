import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const customerService = req.scope.resolve(Modules.CUSTOMER);
  const { period = "30d" } = req.query as any;

  const days = period === "7d" ? 7 : period === "90d" ? 90 : period === "365d" ? 365 : 30;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [totalCustomers, totalCount] = await customerService.listAndCountCustomers(
    {},
    { take: 1 }
  );
  const [newCustomers, newCount] = await customerService.listAndCountCustomers(
    { created_at: { $gte: since.toISOString() } },
    { take: 1 }
  );

  res.json({
    customers: {
      total: totalCount,
      new_in_period: newCount,
      period,
    },
  });
}
