import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { FABRIC_SELLING_MODULE } from "../../../../modules/fabric-selling";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(FABRIC_SELLING_MODULE);

  const [configs] = await service.listAndCountFabricSellingConfigs({
    product_id: req.params.productId,
  });

  if (!configs.length) {
    res.status(404).json({
      type: "not_found",
      message: `No fabric selling config for product ${req.params.productId}`,
    });
    return;
  }

  res.json({ fabric_selling_config: configs[0] });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(FABRIC_SELLING_MODULE);

  const [existing] = await service.listAndCountFabricSellingConfigs({
    product_id: req.params.productId,
  });

  let config;
  if (existing.length) {
    config = await service.updateFabricSellingConfigs({
      id: existing[0].id,
      ...(req.body as any),
    });
  } else {
    config = await service.createFabricSellingConfigs({
      ...(req.body as any),
      product_id: req.params.productId,
    });
  }

  res.json({ fabric_selling_config: config });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(FABRIC_SELLING_MODULE);

  const [existing] = await service.listAndCountFabricSellingConfigs({
    product_id: req.params.productId,
  });

  if (existing.length) {
    await service.deleteFabricSellingConfigs(existing[0].id);
  }

  res.json({
    product_id: req.params.productId,
    object: "fabric_selling_config",
    deleted: true,
  });
};
