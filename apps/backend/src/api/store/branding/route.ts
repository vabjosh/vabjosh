import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { STORE_BRANDING_MODULE } from "../../../modules/store-branding";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const storeBrandingService = req.scope.resolve(STORE_BRANDING_MODULE);

  const [brandings] = await storeBrandingService.listAndCountStoreBrandings(
    {},
    {
      relations: ["policies"],
      take: 1,
    }
  );

  const branding = brandings[0] ?? null;

  if (!branding) {
    res.json({ store_branding: null });
    return;
  }

  // Only return published policies to the store
  const publicBranding = {
    ...branding,
    policies: branding.policies?.filter(
      (p: { is_published: boolean }) => p.is_published
    ),
  };

  res.json({ store_branding: publicBranding });
};
