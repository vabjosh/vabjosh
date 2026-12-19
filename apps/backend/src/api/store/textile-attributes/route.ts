import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { TEXTILE_ATTRIBUTES_MODULE } from "../../../modules/textile-attributes";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(TEXTILE_ATTRIBUTES_MODULE);

  const [attributes] = await service.listAndCountTextileAttributes(
    { is_filterable: true },
    { relations: ["values"], order: { display_order: "ASC" } }
  );

  res.json({ textile_attributes: attributes });
};
