import { defineLink } from "@medusajs/framework/utils";
import StoreBrandingModule from "../modules/store-branding";
import StoreModule from "@medusajs/medusa/store";

export default defineLink(
  StoreModule.linkable.store,
  StoreBrandingModule.linkable.storeBranding
);
