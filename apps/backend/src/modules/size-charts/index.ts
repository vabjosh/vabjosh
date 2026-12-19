import { Module } from "@medusajs/framework/utils";
import SizeChartModuleService from "./service";

export const SIZE_CHARTS_MODULE = "sizeCharts";

export default Module(SIZE_CHARTS_MODULE, {
  service: SizeChartModuleService,
});
