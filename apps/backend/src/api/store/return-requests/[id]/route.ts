import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { RETURN_REQUESTS_MODULE } from "../../../../modules/return-requests"
import { MedusaError } from "@medusajs/framework/utils"

export async function GET(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  const { customer_id } = req.auth_context.app_metadata as {
    customer_id: string
  }
  if (!customer_id) {
    throw new MedusaError(MedusaError.Types.NOT_ALLOWED, "Customer not found")
  }

  const returnService = req.scope.resolve(RETURN_REQUESTS_MODULE)
  const returnReq = await returnService.retrieveReturnRequest(req.params.id, {
    relations: ["items"],
  })

  if (returnReq.customer_id !== customer_id) {
    throw new MedusaError(
      MedusaError.Types.NOT_ALLOWED,
      "Return request not found"
    )
  }

  res.json({ return_request: returnReq })
}
