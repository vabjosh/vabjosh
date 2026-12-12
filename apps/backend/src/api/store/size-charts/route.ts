import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { SIZE_CHARTS_MODULE } from "../../../modules/size-charts";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(SIZE_CHARTS_MODULE);

  const filters: Record<string, any> = { is_active: true };

  if (req.query.category_id) {
    filters.category_id = req.query.category_id;
  }
  if (req.query.gender) {
    filters.gender = req.query.gender;
  }

  const [charts] = await service.listAndCountSizeCharts(filters, {
    relations: ["entries"],
  });

  res.json({ size_charts: charts });
};
