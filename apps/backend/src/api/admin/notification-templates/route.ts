import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { NOTIFICATION_TEMPLATES_MODULE } from "../../../modules/notification-templates";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(NOTIFICATION_TEMPLATES_MODULE);
  const { offset = 0, limit = 50, channel, event_name, is_active } = req.query as any;

  const filters: Record<string, any> = {};
  if (channel) filters.channel = channel;
  if (event_name) filters.event_name = event_name;
  if (is_active !== undefined) filters.is_active = is_active === "true";

  const [templates, count] = await service.listAndCountNotificationTemplates(
    filters,
    {
      skip: Number(offset),
      take: Number(limit),
      order: { event_name: "ASC" },
    }
  );

  res.json({ notification_templates: templates, count, offset: Number(offset), limit: Number(limit) });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(NOTIFICATION_TEMPLATES_MODULE);
  const template = await service.createNotificationTemplates(req.body as any);
  res.status(201).json({ notification_template: template });
}
