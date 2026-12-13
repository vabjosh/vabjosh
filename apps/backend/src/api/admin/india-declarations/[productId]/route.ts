import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { INDIA_DECLARATIONS_MODULE } from "../../../../modules/india-declarations";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(INDIA_DECLARATIONS_MODULE);

  const [declarations] = await service.listAndCountIndiaProductDeclarations({
    product_id: req.params.productId,
  });

  if (!declarations.length) {
    res.status(404).json({
      type: "not_found",
      message: `No declaration found for product ${req.params.productId}`,
    });
    return;
  }

  res.json({ india_product_declaration: declarations[0] });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(INDIA_DECLARATIONS_MODULE);

  const [existing] = await service.listAndCountIndiaProductDeclarations({
    product_id: req.params.productId,
  });

  let declaration;
  if (existing.length) {
    declaration = await service.updateIndiaProductDeclarations({
      id: existing[0].id,
      ...(req.body as any),
    });
  } else {
    declaration = await service.createIndiaProductDeclarations({
      ...(req.body as any),
      product_id: req.params.productId,
    });
  }

  res.json({ india_product_declaration: declaration });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(INDIA_DECLARATIONS_MODULE);

  const [existing] = await service.listAndCountIndiaProductDeclarations({
    product_id: req.params.productId,
  });

  if (existing.length) {
    await service.deleteIndiaProductDeclarations(existing[0].id);
  }

  res.json({
    product_id: req.params.productId,
    object: "india_product_declaration",
    deleted: true,
  });
};
