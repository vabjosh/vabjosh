import type { ExecArgs } from "@medusajs/framework/types";
import { INDIA_TAX_MODULE } from "../modules/india-tax";
import { PIN_SERVICEABILITY_MODULE } from "../modules/pin-serviceability";

export default async function indiaTaxSeed({ container }: ExecArgs) {
  const taxService = container.resolve(INDIA_TAX_MODULE);
  const pinService = container.resolve(PIN_SERVICEABILITY_MODULE);

  const existingRates = await taxService.listHsnTaxRates({}, { take: 1 });
  if (existingRates.length > 0) {
    console.log("India tax data already seeded, skipping.");
    return;
  }

  console.log("Seeding India GST HSN rates for textiles...");

  const hsnRates = [
    { hsn_code: "5007", description: "Woven fabrics of silk", gst_rate_pct: 5 },
    { hsn_code: "5111", description: "Woven fabrics of carded wool", gst_rate_pct: 5 },
    { hsn_code: "5112", description: "Woven fabrics of combed wool", gst_rate_pct: 5 },
    { hsn_code: "5208", description: "Woven cotton fabrics (<= 200 g/m2)", gst_rate_pct: 5 },
    { hsn_code: "5209", description: "Woven cotton fabrics (> 200 g/m2)", gst_rate_pct: 5 },
    { hsn_code: "5210", description: "Woven cotton fabrics with man-made fibres (<= 200 g/m2)", gst_rate_pct: 5 },
    { hsn_code: "5211", description: "Woven cotton fabrics with man-made fibres (> 200 g/m2)", gst_rate_pct: 5 },
    { hsn_code: "5212", description: "Other woven cotton fabrics", gst_rate_pct: 5 },
    { hsn_code: "5407", description: "Woven synthetic filament fabrics", gst_rate_pct: 5 },
    { hsn_code: "5408", description: "Woven artificial filament fabrics", gst_rate_pct: 5 },
    { hsn_code: "5512", description: "Woven synthetic staple fibre fabrics", gst_rate_pct: 5 },
    { hsn_code: "5513", description: "Woven synthetic staple fibre fabrics (blended)", gst_rate_pct: 5 },
    { hsn_code: "5514", description: "Woven synthetic staple fibre fabrics (heavy)", gst_rate_pct: 5 },
    { hsn_code: "5515", description: "Other woven synthetic staple fibre fabrics", gst_rate_pct: 5 },
    { hsn_code: "5516", description: "Woven artificial staple fibre fabrics", gst_rate_pct: 5 },
    { hsn_code: "6101", description: "Knitted overcoats, cloaks (men)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6102", description: "Knitted overcoats, cloaks (women)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6103", description: "Knitted suits, trousers (men)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6104", description: "Knitted suits, dresses (women)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6105", description: "Knitted shirts (men)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6106", description: "Knitted blouses, shirts (women)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6109", description: "T-shirts, singlets, tank tops (knitted)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6110", description: "Jerseys, pullovers, cardigans (knitted)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6201", description: "Woven overcoats, cloaks (men)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6203", description: "Woven suits, trousers (men)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6204", description: "Woven suits, dresses (women)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6205", description: "Woven shirts (men)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6206", description: "Woven blouses, shirts (women)", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6301", description: "Blankets and travelling rugs", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
    { hsn_code: "6302", description: "Bed linen, table linen, kitchen linen", gst_rate_pct: 12, price_threshold: 1000, rate_below_threshold: 5, rate_above_threshold: 12 },
  ];

  for (const rate of hsnRates) {
    await taxService.createHsnTaxRates(rate);
  }

  console.log("Seeding GST state codes...");

  const stateCodes = [
    { state_code: "01", state_name: "Jammu & Kashmir", state_tin: "01" },
    { state_code: "02", state_name: "Himachal Pradesh", state_tin: "02" },
    { state_code: "03", state_name: "Punjab", state_tin: "03" },
    { state_code: "04", state_name: "Chandigarh", state_tin: "04", is_union_territory: true },
    { state_code: "05", state_name: "Uttarakhand", state_tin: "05" },
    { state_code: "06", state_name: "Haryana", state_tin: "06" },
    { state_code: "07", state_name: "Delhi", state_tin: "07", is_union_territory: true },
    { state_code: "08", state_name: "Rajasthan", state_tin: "08" },
    { state_code: "09", state_name: "Uttar Pradesh", state_tin: "09" },
    { state_code: "10", state_name: "Bihar", state_tin: "10" },
    { state_code: "11", state_name: "Sikkim", state_tin: "11" },
    { state_code: "12", state_name: "Arunachal Pradesh", state_tin: "12" },
    { state_code: "13", state_name: "Nagaland", state_tin: "13" },
    { state_code: "14", state_name: "Manipur", state_tin: "14" },
    { state_code: "15", state_name: "Mizoram", state_tin: "15" },
    { state_code: "16", state_name: "Tripura", state_tin: "16" },
    { state_code: "17", state_name: "Meghalaya", state_tin: "17" },
    { state_code: "18", state_name: "Assam", state_tin: "18" },
    { state_code: "19", state_name: "West Bengal", state_tin: "19" },
    { state_code: "20", state_name: "Jharkhand", state_tin: "20" },
    { state_code: "21", state_name: "Odisha", state_tin: "21" },
    { state_code: "22", state_name: "Chhattisgarh", state_tin: "22" },
    { state_code: "23", state_name: "Madhya Pradesh", state_tin: "23" },
    { state_code: "24", state_name: "Gujarat", state_tin: "24" },
    { state_code: "26", state_name: "Dadra & Nagar Haveli and Daman & Diu", state_tin: "26", is_union_territory: true },
    { state_code: "27", state_name: "Maharashtra", state_tin: "27" },
    { state_code: "29", state_name: "Karnataka", state_tin: "29" },
    { state_code: "30", state_name: "Goa", state_tin: "30" },
    { state_code: "31", state_name: "Lakshadweep", state_tin: "31", is_union_territory: true },
    { state_code: "32", state_name: "Kerala", state_tin: "32" },
    { state_code: "33", state_name: "Tamil Nadu", state_tin: "33" },
    { state_code: "34", state_name: "Puducherry", state_tin: "34", is_union_territory: true },
    { state_code: "35", state_name: "Andaman & Nicobar Islands", state_tin: "35", is_union_territory: true },
    { state_code: "36", state_name: "Telangana", state_tin: "36" },
    { state_code: "37", state_name: "Andhra Pradesh", state_tin: "37" },
    { state_code: "38", state_name: "Ladakh", state_tin: "38", is_union_territory: true },
  ];

  for (const sc of stateCodes) {
    await taxService.createGstStateCodes(sc);
  }

  console.log("Seeding sample pincodes...");

  const samplePincodes = [
    { pincode: "400001", city: "Mumbai", district: "Mumbai City", state: "Maharashtra", state_code: "27", is_serviceable: true, cod_available: true, cod_limit: 50000, prepaid_available: true, estimated_delivery_days: 2, zone: "West", is_metro: true },
    { pincode: "110001", city: "New Delhi", district: "Central Delhi", state: "Delhi", state_code: "07", is_serviceable: true, cod_available: true, cod_limit: 50000, prepaid_available: true, estimated_delivery_days: 2, zone: "North", is_metro: true },
    { pincode: "560001", city: "Bangalore", district: "Bangalore Urban", state: "Karnataka", state_code: "29", is_serviceable: true, cod_available: true, cod_limit: 50000, prepaid_available: true, estimated_delivery_days: 3, zone: "South", is_metro: true },
    { pincode: "600001", city: "Chennai", district: "Chennai", state: "Tamil Nadu", state_code: "33", is_serviceable: true, cod_available: true, cod_limit: 50000, prepaid_available: true, estimated_delivery_days: 3, zone: "South", is_metro: true },
    { pincode: "700001", city: "Kolkata", district: "Kolkata", state: "West Bengal", state_code: "19", is_serviceable: true, cod_available: true, cod_limit: 40000, prepaid_available: true, estimated_delivery_days: 4, zone: "East", is_metro: true },
    { pincode: "380001", city: "Ahmedabad", district: "Ahmedabad", state: "Gujarat", state_code: "24", is_serviceable: true, cod_available: true, cod_limit: 40000, prepaid_available: true, estimated_delivery_days: 3, zone: "West", is_metro: true },
    { pincode: "500001", city: "Hyderabad", district: "Hyderabad", state: "Telangana", state_code: "36", is_serviceable: true, cod_available: true, cod_limit: 40000, prepaid_available: true, estimated_delivery_days: 3, zone: "South", is_metro: true },
    { pincode: "302001", city: "Jaipur", district: "Jaipur", state: "Rajasthan", state_code: "08", is_serviceable: true, cod_available: true, cod_limit: 30000, prepaid_available: true, estimated_delivery_days: 4, zone: "North" },
    { pincode: "395001", city: "Surat", district: "Surat", state: "Gujarat", state_code: "24", is_serviceable: true, cod_available: true, cod_limit: 30000, prepaid_available: true, estimated_delivery_days: 3, zone: "West" },
    { pincode: "793001", city: "Shillong", district: "East Khasi Hills", state: "Meghalaya", state_code: "17", is_serviceable: true, cod_available: false, prepaid_available: true, estimated_delivery_days: 7, zone: "NorthEast" },
  ];

  for (const pin of samplePincodes) {
    await pinService.createPinServiceabilities(pin);
  }

  console.log("India tax and serviceability data seeded successfully.");
}
