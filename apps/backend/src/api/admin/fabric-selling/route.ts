import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { FABRIC_SELLING_MODULE } from "../../../modules/fabric-selling";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(FABRIC_SELLING_MODULE);

  const [configs, count] =
    await service.listAndCountFabricSellingConfigs({});

  res.json({ fabric_selling_configs: configs, count });
};
