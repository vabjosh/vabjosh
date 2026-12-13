import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { STORE_BRANDING_MODULE } from "../../../modules/store-branding";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const storeBrandingService = req.scope.resolve(STORE_BRANDING_MODULE);

  const [brandings, count] = await storeBrandingService.listAndCountStoreBrandings(
    {},
    {
      relations: ["policies"],
    }
  );

  res.json({ store_brandings: brandings, count });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const storeBrandingService = req.scope.resolve(STORE_BRANDING_MODULE);

  const branding = await storeBrandingService.createStoreBrandings(req.body as any);

  res.status(201).json({ store_branding: branding });
};
