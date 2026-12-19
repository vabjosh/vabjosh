import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { TEXTILE_ATTRIBUTES_MODULE } from "../../../../modules/textile-attributes";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(TEXTILE_ATTRIBUTES_MODULE);

  const attribute = await service.retrieveTextileAttribute(req.params.id, {
    relations: ["values"],
  });

  res.json({ textile_attribute: attribute });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(TEXTILE_ATTRIBUTES_MODULE);

  const { values, ...attributeData } = req.body as Record<string, any>;

  if (Object.keys(attributeData).length > 0) {
    await service.updateTextileAttributes({ id: req.params.id, ...attributeData });
  }

  if (Array.isArray(values)) {
    for (const val of values) {
      if (val.id) {
        await service.updateAttributeValues(val);
      } else {
        await service.createAttributeValues({
          ...val,
          textile_attribute_id: req.params.id,
        });
      }
    }
  }

  const updated = await service.retrieveTextileAttribute(req.params.id, {
    relations: ["values"],
  });

  res.json({ textile_attribute: updated });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(TEXTILE_ATTRIBUTES_MODULE);

  await service.deleteTextileAttributes(req.params.id);

  res.json({ id: req.params.id, object: "textile_attribute", deleted: true });
};
