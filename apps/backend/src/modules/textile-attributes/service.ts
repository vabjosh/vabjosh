import { MedusaService } from "@medusajs/framework/utils";
import { TextileAttribute } from "./models/textile-attribute";
import { AttributeValue } from "./models/attribute-value";
import { ProductTextileData } from "./models/product-textile-data";

export default class TextileAttributeModuleService extends MedusaService({
  TextileAttribute,
  AttributeValue,
  ProductTextileData,
}) {}
