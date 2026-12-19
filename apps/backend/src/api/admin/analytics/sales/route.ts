import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const orderService = req.scope.resolve(Modules.ORDER);
  const { period = "30d", currency_code = "inr" } = req.query as any;

  const days = period === "7d" ? 7 : period === "90d" ? 90 : period === "365d" ? 365 : 30;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [orders] = await orderService.listAndCountOrders(
    { created_at: { $gte: since.toISOString() } } as any,
    { take: 10000, order: { created_at: "ASC" } }
  );

  const dailyMap = new Map<string, { count: number; revenue: number }>();
  for (const order of orders) {
    const day = new Date(order.created_at).toISOString().slice(0, 10);
    const existing = dailyMap.get(day) || { count: 0, revenue: 0 };
    existing.count++;
    existing.revenue += Number(order.total || 0);
    dailyMap.set(day, existing);
  }

  const daily = Array.from(dailyMap.entries())
    .map(([date, data]) => ({ date, ...data }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const totalRevenue = orders.reduce(
    (sum: number, o: any) => sum + Number(o.total || 0),
    0
  );

  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

  res.json({
    sales: {
      period,
      currency_code,
      total_orders: orders.length,
      total_revenue: totalRevenue,
      average_order_value: Math.round(avgOrderValue * 100) / 100,
      daily,
    },
  });
}
