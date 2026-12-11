import { MedusaContainer } from "@medusajs/framework";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import {
  createRegionsWorkflow,
  createTaxRegionsWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";
import { STORE_BRANDING_MODULE } from "../modules/store-branding";

export default async function india_market_seed({
  container,
}: {
  container: MedusaContainer;
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const link = container.resolve(ContainerRegistrationKeys.LINK);

  // Check if India region already exists
  const { data: existingRegions } = await query.graph({
    entity: "region",
    fields: ["id", "name"],
    filters: { name: "India" },
  });

  const skipRegion = existingRegions.length > 0;
  if (skipRegion) {
    logger.info("India region already exists, skipping region creation.");
  }

  logger.info("Seeding India market data...");

  // Get the existing store to add INR currency
  const { data: stores } = await query.graph({
    entity: "store",
    fields: ["id", "name", "supported_currencies.*"],
  });

  const store = stores[0];
  if (!store) {
    logger.warn("No store found, skipping India market seed.");
    return;
  }

  // Add INR to supported currencies if not already present
  const hasInr = store.supported_currencies?.some(
    (c: { currency_code: string }) => c.currency_code === "inr"
  );

  if (!hasInr) {
    logger.info("Adding INR to store supported currencies...");
    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: store.id },
        update: {
          supported_currencies: [
            ...(store.supported_currencies || []).map(
              (c: { currency_code: string; is_default: boolean }) => ({
                currency_code: c.currency_code,
                is_default: false,
              })
            ),
            {
              currency_code: "inr",
              is_default: true,
            },
          ],
        },
      },
    });
    logger.info("Added INR as default currency.");
  }

  if (!skipRegion) {
    // Create India region
    logger.info("Creating India region...");
    await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: "India",
            currency_code: "inr",
            countries: ["in"],
            payment_providers: ["pp_system_default"],
          },
        ],
      },
    });
    logger.info("Created India region.");

    // Create India tax region
    logger.info("Creating India tax region...");
    await createTaxRegionsWorkflow(container).run({
      input: [
        {
          country_code: "in",
        },
      ],
    });
    logger.info("Created India tax region.");
  }

  // Create default store branding
  const storeBrandingService = container.resolve(STORE_BRANDING_MODULE);
  const existingBrandings = await storeBrandingService.listStoreBrandings({});

  if (existingBrandings.length === 0) {
    logger.info("Creating default store branding...");
    const branding = await storeBrandingService.createStoreBrandings({
      business_name: "Vabjosh Commerce",
      store_name: "Vabjosh",
      store_description: "Generic International Textile & Apparel E-Commerce Platform",
      primary_color: "#1A1A2E",
      secondary_color: "#FFFFFF",
      accent_color: "#E94560",
      font_family: "Noto Sans",
      heading_font_family: "Noto Sans",
      default_currency_code: "INR",
      default_country_code: "in",
      default_locale: "en",
    });

    // Link branding to store
    await link.create({
      [Modules.STORE]: {
        store_id: store.id,
      },
      [STORE_BRANDING_MODULE]: {
        store_branding_id: branding.id,
      },
    });

    // Create default policies (unpublished, to be filled in by admin)
    const policyTypes = [
      { type: "return_policy", title: "Return Policy" },
      { type: "shipping_policy", title: "Shipping Policy" },
      { type: "terms_and_conditions", title: "Terms and Conditions" },
      { type: "privacy_policy", title: "Privacy Policy" },
      { type: "refund_policy", title: "Refund Policy" },
      { type: "cancellation_policy", title: "Cancellation Policy" },
    ] as const;

    for (const policy of policyTypes) {
      await storeBrandingService.createStorePolicies({
        type: policy.type,
        title: policy.title,
        content: `[Draft] ${policy.title} content to be configured by administrator.`,
        is_published: false,
        locale: "en",
        store_branding_id: branding.id,
      });
    }

    logger.info("Created default store branding with draft policies.");
  }

  logger.info("India market seed completed.");
}
