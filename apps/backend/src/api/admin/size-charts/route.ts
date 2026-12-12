import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { SIZE_CHARTS_MODULE } from "../../../modules/size-charts";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(SIZE_CHARTS_MODULE);

  const [charts, count] = await service.listAndCountSizeCharts(
    {},
    { relations: ["entries"] }
  );

  res.json({ size_charts: charts, count });
};

export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  const service = req.scope.resolve(SIZE_CHARTS_MODULE);
  const { entries, ...chartData } = req.body as Record<string, any>;

  const chart = await service.createSizeCharts(chartData);

  if (Array.isArray(entries) && entries.length > 0) {
    await service.createSizeChartEntries(
      entries.map((e: any, i: number) => ({
        ...e,
        size_chart_id: chart.id,
        display_order: e.display_order ?? i,
      }))
    );
  }

  const full = await service.retrieveSizeChart(chart.id, {
    relations: ["entries"],
  });

  res.status(201).json({ size_chart: full });
};
