import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const checks: Record<string, { status: string; latency_ms?: number; error?: string }> = {};

  const checkService = async (name: string, moduleName: string, method: string) => {
    const start = Date.now();
    try {
      const service = req.scope.resolve(moduleName);
      await (service as any)[method]({}, { take: 1 });
      checks[name] = { status: "healthy", latency_ms: Date.now() - start };
    } catch (err: any) {
      checks[name] = {
        status: "unhealthy",
        latency_ms: Date.now() - start,
        error: err.message?.slice(0, 100),
      };
    }
  };

  await Promise.all([
    checkService("orders", Modules.ORDER, "listAndCountOrders"),
    checkService("products", Modules.PRODUCT, "listAndCountProducts"),
    checkService("customers", Modules.CUSTOMER, "listAndCountCustomers"),
  ]);

  const allHealthy = Object.values(checks).every((c) => c.status === "healthy");

  res.status(allHealthy ? 200 : 503).json({
    status: allHealthy ? "healthy" : "degraded",
    timestamp: new Date().toISOString(),
    uptime_seconds: Math.floor(process.uptime()),
    memory_mb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
    checks,
  });
}
