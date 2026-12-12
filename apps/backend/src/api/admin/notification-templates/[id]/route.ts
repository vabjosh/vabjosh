import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { NOTIFICATION_TEMPLATES_MODULE } from "../../../../modules/notification-templates";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(NOTIFICATION_TEMPLATES_MODULE);
  const template = await service.retrieveNotificationTemplate(req.params.id);
  res.json({ notification_template: template });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(NOTIFICATION_TEMPLATES_MODULE);
  await service.updateNotificationTemplates({
    id: req.params.id,
    ...(req.body as any),
  });
  const template = await service.retrieveNotificationTemplate(req.params.id);
  res.json({ notification_template: template });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(NOTIFICATION_TEMPLATES_MODULE);
  await service.deleteNotificationTemplates(req.params.id);
  res.json({ id: req.params.id, deleted: true });
}
