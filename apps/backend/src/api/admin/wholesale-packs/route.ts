import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { WHOLESALE_PACKS_MODULE } from "../../../modules/wholesale-packs";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(WHOLESALE_PACKS_MODULE);

  const [packs, count] = await service.listAndCountWholesalePacks(
    {},
    { relations: ["lines"] }
  );

  res.json({ wholesale_packs: packs, count });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(WHOLESALE_PACKS_MODULE);
  const { lines, ...packData } = req.body as Record<string, any>;

  const pack = await service.createWholesalePacks(packData);

  if (Array.isArray(lines) && lines.length > 0) {
    await service.createPackLines(
      lines.map((l: any) => ({
        ...l,
        wholesale_pack_id: pack.id,
      }))
    );
  }

  const full = await service.retrieveWholesalePack(pack.id, {
    relations: ["lines"],
  });

  res.status(201).json({ wholesale_pack: full });
};
