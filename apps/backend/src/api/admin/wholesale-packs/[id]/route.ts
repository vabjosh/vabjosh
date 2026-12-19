import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { WHOLESALE_PACKS_MODULE } from "../../../../modules/wholesale-packs";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(WHOLESALE_PACKS_MODULE);

  const pack = await service.retrieveWholesalePack(req.params.id, {
    relations: ["lines"],
  });

  res.json({ wholesale_pack: pack });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(WHOLESALE_PACKS_MODULE);
  const { lines, ...packData } = req.body as Record<string, any>;

  if (Object.keys(packData).length > 0) {
    await service.updateWholesalePacks({ id: req.params.id, ...packData });
  }

  if (Array.isArray(lines)) {
    for (const line of lines) {
      if (line.id) {
        await service.updatePackLines(line);
      } else {
        await service.createPackLines({
          ...line,
          wholesale_pack_id: req.params.id,
        });
      }
    }
  }

  const updated = await service.retrieveWholesalePack(req.params.id, {
    relations: ["lines"],
  });

  res.json({ wholesale_pack: updated });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(WHOLESALE_PACKS_MODULE);

  await service.deleteWholesalePacks(req.params.id);

  res.json({ id: req.params.id, object: "wholesale_pack", deleted: true });
};
