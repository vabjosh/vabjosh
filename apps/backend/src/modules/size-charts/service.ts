import { MedusaService } from "@medusajs/framework/utils";
import { SizeChart } from "./models/size-chart";
import { SizeChartEntry } from "./models/size-chart-entry";

export default class SizeChartModuleService extends MedusaService({
  SizeChart,
  SizeChartEntry,
}) {}
