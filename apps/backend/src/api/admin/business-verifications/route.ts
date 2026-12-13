import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { BUSINESS_VERIFICATION_MODULE } from "../../../modules/business-verification";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  const filters: Record<string, unknown> = {};
  if (req.query.company_id) filters.company_id = req.query.company_id;
  if (req.query.status) filters.status = req.query.status;

  const [verifications, count] = await service.listAndCountBusinessVerifications(
    filters,
    {
      relations: ["documents"],
      order: { created_at: "DESC" },
      take: Number(req.query.limit ?? 20),
      skip: Number(req.query.offset ?? 0),
    }
  );

  res.json({ verifications, count });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  const verification = await service.createBusinessVerifications({
    ...(req.body as any),
    submitted_at: new Date().toISOString(),
  });

  res.status(201).json({ verification });
}
