import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INDIA_DECLARATIONS_MODULE } from "../../../modules/india-declarations";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(INDIA_DECLARATIONS_MODULE);

  const [declarations, count] =
    await service.listAndCountIndiaProductDeclarations({});

  res.json({ india_product_declarations: declarations, count });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(INDIA_DECLARATIONS_MODULE);

  const declaration = await service.createIndiaProductDeclarations(req.body as any);

  res.status(201).json({ india_product_declaration: declaration });
};
