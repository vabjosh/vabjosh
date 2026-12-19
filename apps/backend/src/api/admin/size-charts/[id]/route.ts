import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { SIZE_CHARTS_MODULE } from "../../../../modules/size-charts";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(SIZE_CHARTS_MODULE);

  const chart = await service.retrieveSizeChart(req.params.id, {
    relations: ["entries"],
  });

  res.json({ size_chart: chart });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(SIZE_CHARTS_MODULE);
  const { entries, ...chartData } = req.body as Record<string, any>;

  if (Object.keys(chartData).length > 0) {
    await service.updateSizeCharts({ id: req.params.id, ...chartData });
  }

  if (Array.isArray(entries)) {
    for (const entry of entries) {
      if (entry.id) {
        await service.updateSizeChartEntries(entry);
      } else {
        await service.createSizeChartEntries({
          ...entry,
          size_chart_id: req.params.id,
        });
      }
    }
  }

  const updated = await service.retrieveSizeChart(req.params.id, {
    relations: ["entries"],
  });

  res.json({ size_chart: updated });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(SIZE_CHARTS_MODULE);

  await service.deleteSizeCharts(req.params.id);

  res.json({ id: req.params.id, object: "size_chart", deleted: true });
};
