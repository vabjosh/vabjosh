import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { BUSINESS_VERIFICATION_MODULE } from "../../../../modules/business-verification";
import { COMPANY_MODULE } from "../../../../modules/company";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  const verification = await service.retrieveBusinessVerification(
    req.params.id,
    { relations: ["documents"] }
  );

  res.json({ verification });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  const { status, reviewer_notes, rejection_reason, ...rest } = req.body as any;

  const updateData: Record<string, unknown> = {
    id: req.params.id,
    ...rest,
  };

  if (status) {
    updateData.status = status;

    if (status === "approved" || status === "rejected") {
      updateData.reviewed_at = new Date().toISOString();
      updateData.reviewer_id = (req as any).auth_context?.actor_id ?? null;
    }

    if (status === "rejected" && rejection_reason) {
      updateData.rejection_reason = rejection_reason;
    }

    if (reviewer_notes) {
      updateData.reviewer_notes = reviewer_notes;
    }

    if (status === "approved") {
      const existing = await service.retrieveBusinessVerification(req.params.id);
      if (existing.company_id) {
        const companyService = req.scope.resolve(COMPANY_MODULE);
        await companyService.updateCompanies({
          id: existing.company_id,
          verification_status: "verified",
          gstin: existing.gstin ?? undefined,
          pan: existing.pan ?? undefined,
        });
      }
    }

    if (status === "rejected") {
      const existing = await service.retrieveBusinessVerification(req.params.id);
      if (existing.company_id) {
        const companyService = req.scope.resolve(COMPANY_MODULE);
        await companyService.updateCompanies({
          id: existing.company_id,
          verification_status: "rejected",
        });
      }
    }
  }

  const verification = await service.updateBusinessVerifications(updateData);

  res.json({ verification });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  await service.deleteBusinessVerifications(req.params.id);

  res.json({ id: req.params.id, deleted: true });
}
