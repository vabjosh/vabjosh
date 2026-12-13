import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";
import { BUSINESS_VERIFICATION_MODULE } from "../../../modules/business-verification";
import { COMPANY_MODULE } from "../../../modules/company";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const customerId = (req as any).auth_context?.actor_id;
  if (!customerId) {
    throw new MedusaError(MedusaError.Types.NOT_ALLOWED, "Authentication required");
  }

  const companyService = req.scope.resolve(COMPANY_MODULE);
  const employees = await companyService.listEmployees(
    { id: customerId },
    { relations: ["company"] }
  );

  if (!employees.length || !employees[0]?.company?.id) {
    res.json({ verifications: [] });
    return;
  }

  const companyId = employees[0].company.id;
  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  const verifications = await service.listBusinessVerifications(
    { company_id: companyId },
    { relations: ["documents"], order: { created_at: "DESC" } }
  );

  res.json({ verifications });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const customerId = (req as any).auth_context?.actor_id;
  if (!customerId) {
    throw new MedusaError(MedusaError.Types.NOT_ALLOWED, "Authentication required");
  }

  const { company_id, gstin, pan, business_name_on_gst, documents } = req.body as any;

  if (!company_id) {
    throw new MedusaError(MedusaError.Types.INVALID_DATA, "company_id is required");
  }

  const service = req.scope.resolve(BUSINESS_VERIFICATION_MODULE);

  const companyService = req.scope.resolve(COMPANY_MODULE);
  await companyService.updateCompanies({
    id: company_id,
    verification_status: "pending",
    ...(gstin ? { gstin } : {}),
    ...(pan ? { pan } : {}),
  });

  const verification = await service.createBusinessVerifications({
    company_id,
    gstin,
    pan,
    business_name_on_gst,
    status: "submitted",
    submitted_at: new Date().toISOString(),
  });

  if (documents?.length) {
    for (const doc of documents) {
      await service.createVerificationDocuments({
        ...doc,
        business_verification_id: verification.id,
      });
    }
  }

  const result = await service.retrieveBusinessVerification(verification.id, {
    relations: ["documents"],
  });

  res.status(201).json({ verification: result });
}
