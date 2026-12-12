import { MedusaService } from "@medusajs/framework/utils";
import { NotificationTemplate } from "./models/notification-template";
import { NotificationLog } from "./models/notification-log";

class NotificationTemplatesModuleService extends MedusaService({
  NotificationTemplate,
  NotificationLog,
}) {}

export default NotificationTemplatesModuleService;
