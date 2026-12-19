import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { NOTIFICATION_TEMPLATES_MODULE } from "../../../modules/notification-templates";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(NOTIFICATION_TEMPLATES_MODULE);
  const { offset = 0, limit = 50, channel, status, recipient, event_name } = req.query as any;

  const filters: Record<string, any> = {};
  if (channel) filters.channel = channel;
  if (status) filters.status = status;
  if (recipient) filters.recipient = recipient;
  if (event_name) filters.event_name = event_name;

  const [logs, count] = await service.listAndCountNotificationLogs(
    filters,
    {
      skip: Number(offset),
      take: Number(limit),
      order: { created_at: "DESC" },
    }
  );

  res.json({ notification_logs: logs, count, offset: Number(offset), limit: Number(limit) });
}
