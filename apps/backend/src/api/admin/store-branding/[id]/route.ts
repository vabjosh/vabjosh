import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { STORE_BRANDING_MODULE } from "../../../../modules/store-branding";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const storeBrandingService = req.scope.resolve(STORE_BRANDING_MODULE);

  const branding = await storeBrandingService.retrieveStoreBranding(req.params.id, {
    relations: ["policies"],
  });

  res.json({ store_branding: branding });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const storeBrandingService = req.scope.resolve(STORE_BRANDING_MODULE);

  const { policies, ...brandingData } = req.body as Record<string, any>;

  if (Object.keys(brandingData).length > 0) {
    await storeBrandingService.updateStoreBrandings({
      id: req.params.id,
      ...brandingData,
    });
  }

  if (Array.isArray(policies)) {
    for (const policy of policies) {
      if (policy.id) {
        await storeBrandingService.updateStorePolicies(policy);
      }
    }
  }

  const updated = await storeBrandingService.retrieveStoreBranding(req.params.id, {
    relations: ["policies"],
  });

  res.json({ store_branding: updated });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const storeBrandingService = req.scope.resolve(STORE_BRANDING_MODULE);

  await storeBrandingService.deleteStoreBrandings(req.params.id);

  res.status(200).json({ id: req.params.id, object: "store_branding", deleted: true });
};
