import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { TEXTILE_ATTRIBUTES_MODULE } from "../../../modules/textile-attributes";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(TEXTILE_ATTRIBUTES_MODULE);

  const [attributes, count] = await service.listAndCountTextileAttributes(
    {},
    { relations: ["values"], order: { display_order: "ASC" } }
  );

  res.json({ textile_attributes: attributes, count });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(TEXTILE_ATTRIBUTES_MODULE);
  const { values, ...attributeData } = req.body as Record<string, any>;

  const attribute = await service.createTextileAttributes(attributeData);

  if (Array.isArray(values) && values.length > 0) {
    await service.createAttributeValues(
      values.map((v: any, i: number) => ({
        ...v,
        textile_attribute_id: attribute.id,
        display_order: v.display_order ?? i,
      }))
    );
  }

  const full = await service.retrieveTextileAttribute(attribute.id, {
    relations: ["values"],
  });

  res.status(201).json({ textile_attribute: full });
};
