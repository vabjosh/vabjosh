import { ExecArgs } from "@medusajs/framework/types";
import { TEXTILE_ATTRIBUTES_MODULE } from "../modules/textile-attributes";

export default async function textileAttributesSeed({ container }: ExecArgs) {
  const service = container.resolve(TEXTILE_ATTRIBUTES_MODULE);

  const [existing] = await service.listAndCountTextileAttributes({});
  if (existing.length > 0) {
    console.log("Textile attributes already seeded, skipping.");
    return;
  }

  console.log("Seeding default textile attributes...");

  const attributes = [
    {
      name: "Fabric Type",
      code: "fabric_type",
      type: "select",
      is_filterable: true,
      is_required: true,
      display_order: 1,
      values: [
        "Cotton", "Silk", "Polyester", "Linen", "Wool", "Denim",
        "Chiffon", "Georgette", "Satin", "Velvet", "Rayon", "Nylon",
        "Jute", "Khadi", "Chanderi", "Banarasi", "Organza", "Net",
        "Crepe", "Tussar", "Muslin", "Jacquard", "Lycra", "Modal",
      ],
    },
    {
      name: "Material Composition",
      code: "material_composition",
      type: "text",
      is_filterable: false,
      is_required: true,
      display_order: 2,
      description: "e.g. 100% Cotton, 60% Cotton 40% Polyester",
    },
    {
      name: "Weave Type",
      code: "weave_type",
      type: "select",
      is_filterable: true,
      display_order: 3,
      values: [
        "Plain", "Twill", "Satin", "Dobby", "Jacquard", "Basket",
        "Oxford", "Herringbone", "Sateen", "Poplin", "Canvas",
        "Handloom", "Power Loom",
      ],
    },
    {
      name: "GSM",
      code: "gsm",
      type: "number",
      unit: "g/m²",
      is_filterable: true,
      display_order: 4,
      description: "Grams per square metre",
    },
    {
      name: "Pattern",
      code: "pattern",
      type: "select",
      is_filterable: true,
      display_order: 5,
      values: [
        "Solid", "Striped", "Checked", "Printed", "Floral", "Paisley",
        "Geometric", "Abstract", "Polka Dot", "Animal Print",
        "Embroidered", "Woven", "Block Print", "Batik", "Ikat",
        "Tie-Dye", "Kalamkari", "Bandhani",
      ],
    },
    {
      name: "Gender",
      code: "gender",
      type: "select",
      is_filterable: true,
      display_order: 6,
      values: ["Men", "Women", "Unisex", "Boys", "Girls", "Infant"],
    },
    {
      name: "Season",
      code: "season",
      type: "multi_select",
      is_filterable: true,
      display_order: 7,
      values: ["Spring", "Summer", "Monsoon", "Autumn", "Winter", "All Season"],
    },
    {
      name: "Occasion",
      code: "occasion",
      type: "multi_select",
      is_filterable: true,
      display_order: 8,
      values: [
        "Casual", "Formal", "Party", "Wedding", "Festive", "Office",
        "Sports", "Lounge", "Beach", "Traditional", "Ethnic",
      ],
    },
    {
      name: "Style",
      code: "style",
      type: "select",
      is_filterable: true,
      display_order: 9,
      values: [
        "Western", "Indian", "Indo-Western", "Bohemian", "Classic",
        "Contemporary", "Streetwear", "Minimalist", "Vintage",
      ],
    },
    {
      name: "Care Instructions",
      code: "care_instructions",
      type: "multi_select",
      is_filterable: false,
      display_order: 10,
      values: [
        "Machine Wash", "Hand Wash Only", "Dry Clean Only",
        "Do Not Bleach", "Iron Low Heat", "Iron Medium Heat",
        "Do Not Iron", "Tumble Dry Low", "Line Dry", "Flat Dry",
        "Do Not Wring", "Steam Iron",
      ],
    },
    {
      name: "Thickness",
      code: "thickness",
      type: "select",
      is_filterable: true,
      display_order: 11,
      values: ["Sheer", "Lightweight", "Medium", "Heavyweight", "Extra Heavy"],
    },
    {
      name: "Width",
      code: "fabric_width",
      type: "number",
      unit: "cm",
      is_filterable: false,
      display_order: 12,
      description: "Fabric width in centimetres",
    },
    {
      name: "Length",
      code: "fabric_length",
      type: "number",
      unit: "m",
      is_filterable: false,
      display_order: 13,
      description: "Fabric length in metres (for fabric-by-length products)",
    },
    {
      name: "Composition Percentage",
      code: "composition_pct",
      type: "text",
      is_filterable: false,
      display_order: 14,
      description: "JSON: [{\"material\":\"Cotton\",\"pct\":60},{\"material\":\"Polyester\",\"pct\":40}]",
    },
  ];

  for (const attr of attributes) {
    const { values, description, ...data } = attr;

    const created = await service.createTextileAttributes({
      ...data,
      description: description ?? null,
    });

    if (values && values.length > 0) {
      await service.createAttributeValues(
        values.map((v: string, i: number) => ({
          value: v,
          label: v,
          display_order: i,
          textile_attribute_id: created.id,
        }))
      );
    }
  }

  console.log("Textile attributes seed completed.");
}
