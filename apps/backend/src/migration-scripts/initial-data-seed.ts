import { MedusaContainer } from "@medusajs/framework";
import { DEFAULT_REGION_STORE_POLICIES } from "../utils/region-store-policies";
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createProductCategoriesWorkflow,
  createProductOptionsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
} from "@medusajs/medusa/core-flows";

export default async function initial_data_seed({
  container,
}: {
  container: MedusaContainer;
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const fulfillmentModuleService = container.resolve(
    ModuleRegistrationName.FULFILLMENT
  );

  const countries = ["gb", "de", "dk", "se", "fr", "es", "it", "in"];

  logger.info("Seeding store data...");
  const {
    result: [defaultSalesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: {
      salesChannelsData: [
        {
          name: "Default Sales Channel",
          description: "Created by Medusa",
        },
      ],
    },
  });

  const {
    result: [publishableApiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: "Default Publishable API Key",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  });

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel.id],
    },
  });

  const {
    result: [store],
  } = await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: "Tantu by Ladachi Silk",
          supported_currencies: [
            {
              currency_code: "inr",
              is_default: true,
            },
            {
              currency_code: "usd",
              is_default: false,
            },
            {
              currency_code: "eur",
              is_default: false,
            },
          ],
          default_sales_channel_id: defaultSalesChannel.id,
        },
      ],
    },
  });

  logger.info("Seeding region data...");
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "Europe",
          currency_code: "eur",
          countries,
          payment_providers: ["pp_system_default"],
          metadata: DEFAULT_REGION_STORE_POLICIES,
        },
      ],
    },
  });
  const region = regionResult[0];
  logger.info("Finished seeding regions.");

  logger.info("Seeding tax regions...");
  await createTaxRegionsWorkflow(container).run({
    input: countries.map((country_code) => ({
      country_code,
      provider_id: "tp_system",
    })),
  });
  logger.info("Finished seeding tax regions.");

  logger.info("Seeding stock location data...");
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "European Warehouse",
          address: {
            city: "Copenhagen",
            country_code: "DK",
            address_1: "",
          },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: "manual_manual",
    },
  });

  logger.info("Seeding fulfillment data...");
  const { result: shippingProfileResult } =
    await createShippingProfilesWorkflow(container).run({
      input: {
        data: [
          {
            name: "Default",
            type: "default",
          },
        ],
      },
    });
  const shippingProfile = shippingProfileResult[0];

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "European Warehouse delivery",
    type: "shipping",
    service_zones: [
      {
        name: "Europe",
        geo_zones: [
          {
            country_code: "gb",
            type: "country",
          },
          {
            country_code: "de",
            type: "country",
          },
          {
            country_code: "dk",
            type: "country",
          },
          {
            country_code: "se",
            type: "country",
          },
          {
            country_code: "fr",
            type: "country",
          },
          {
            country_code: "es",
            type: "country",
          },
          {
            country_code: "it",
            type: "country",
          },
        ],
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  });

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Standard Shipping",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "Ship in 2-3 days.",
          code: "standard",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 10,
          },
          {
            currency_code: "eur",
            amount: 10,
          },
          {
            region_id: region.id,
            amount: 10,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Express Shipping",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Express",
          description: "Ship in 24 hours.",
          code: "express",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 10,
          },
          {
            currency_code: "eur",
            amount: 10,
          },
          {
            region_id: region.id,
            amount: 10,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
    ],
  });
  logger.info("Finished seeding fulfillment data.");

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel.id],
    },
  });
  logger.info("Finished seeding stock location data.");

  logger.info("Seeding product data...");
  const {
    result: [collection],
  } = await createCollectionsWorkflow(container).run({
    input: {
      collections: [
        {
          title: "Featured",
          handle: "featured",
        },
      ],
    },
  });

  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: [
        {
          name: "Sarees",
          is_active: true,
        },
        {
          name: "Silk Sarees",
          is_active: true,
        },
        {
          name: "Festive Collection",
          is_active: true,
        },
        {
          name: "Bridal Collection",
          is_active: true,
        },
      ],
    },
  });

  const { result: productOptions } = await createProductOptionsWorkflow(
    container
  ).run({
    input: {
      product_options: [
        {
          title: "Fabric",
          values: ["Pure Silk", "Art Silk", "Cotton Silk"],
        },
        {
          title: "Color",
          values: ["Royal Blue", "Maroon", "Black", "Teal", "Gold"],
        },
      ],
    },
  });

  const fabricOption = productOptions.find((o) => o.title === "Fabric")!;
  const colorOption = productOptions.find((o) => o.title === "Color")!;

  const valueId = (
    option: (typeof productOptions)[number],
    value: string
  ): string => option.values!.find((v) => v.value === value)!.id;

  const storefrontUrl = process.env.STOREFRONT_URL || "http://localhost:8000";

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Royal Peacock Zari Silk Saree | Gold Embroidery | Handcrafted",
          collection_id: collection.id,
          category_ids: [
            categoryResult.find((cat) => cat.name === "Silk Sarees")?.id!,
            categoryResult.find((cat) => cat.name === "Festive Collection")?.id!,
          ],
          description:
            "An exquisite royal blue pure silk saree adorned with intricate gold zari peacock embroidery. The pallu features a magnificent peacock motif surrounded by delicate floral scrollwork, while the border showcases traditional gold zari weaving. Each piece is handcrafted by master artisans, making it perfect for weddings, festive celebrations, and grand occasions. Saree length: 5.5 metres with 0.8 metre blouse piece.",
          weight: 800,
          status: ProductStatus.PUBLISHED,
          images: [
            {
              url: `${storefrontUrl}/products/peacock-zari-silk-saree.jpg`,
            },
          ],
          options: [
            {
              id: fabricOption.id,
              value_ids: [
                valueId(fabricOption, "Pure Silk"),
              ],
            },
            {
              id: colorOption.id,
              value_ids: [
                valueId(colorOption, "Royal Blue"),
              ],
            },
          ],
          variants: [
            {
              title: "Pure Silk / Royal Blue",
              sku: "SAREE-PEACOCK-BLUE",
              options: {
                Fabric: "Pure Silk",
                Color: "Royal Blue",
              },
              manage_inventory: false,
              prices: [
                {
                  amount: 12999,
                  currency_code: "inr",
                },
                {
                  amount: 155,
                  currency_code: "usd",
                },
                {
                  amount: 145,
                  currency_code: "eur",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
      ],
    },
  });

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Heritage Maroon Silk Saree | Black Pallu | Floral Border",
          collection_id: collection.id,
          category_ids: [
            categoryResult.find((cat) => cat.name === "Sarees")?.id!,
            categoryResult.find((cat) => cat.name === "Bridal Collection")?.id!,
          ],
          description:
            "A stunning deep maroon silk saree with a dramatic black pallu featuring traditional floral border embroidery in rich crimson thread. The elegant two-tone design transitions seamlessly from maroon to black, creating a regal silhouette. The intricate border work showcases heritage craftsmanship passed down through generations. Perfect for evening events, wedding receptions, and formal gatherings. Saree length: 5.5 metres with 0.8 metre blouse piece.",
          weight: 750,
          status: ProductStatus.PUBLISHED,
          images: [
            {
              url: `${storefrontUrl}/products/heritage-maroon-silk-saree.jpg`,
            },
          ],
          options: [
            {
              id: fabricOption.id,
              value_ids: [
                valueId(fabricOption, "Pure Silk"),
              ],
            },
            {
              id: colorOption.id,
              value_ids: [
                valueId(colorOption, "Maroon"),
              ],
            },
          ],
          variants: [
            {
              title: "Pure Silk / Maroon",
              sku: "SAREE-HERITAGE-MAROON",
              options: {
                Fabric: "Pure Silk",
                Color: "Maroon",
              },
              manage_inventory: false,
              prices: [
                {
                  amount: 8999,
                  currency_code: "inr",
                },
                {
                  amount: 109,
                  currency_code: "usd",
                },
                {
                  amount: 99,
                  currency_code: "eur",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
      ],
    },
  });

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Classic Kanjeevaram Silk Saree | Gold Pallu | Temple Border",
          collection_id: collection.id,
          category_ids: [
            categoryResult.find((cat) => cat.name === "Silk Sarees")?.id!,
            categoryResult.find((cat) => cat.name === "Bridal Collection")?.id!,
          ],
          description:
            "A timeless black Kanjeevaram silk saree featuring a resplendent gold zari pallu and traditional temple border. Woven on handlooms in the Kanchipuram tradition, this saree showcases the distinctive contrast weave technique with gold butta motifs scattered across the body. The heavy gold pallu with geometric patterns and the classic temple border make this an heirloom piece. Ideal for weddings, pujas, and auspicious ceremonies. Saree length: 5.5 metres with 0.8 metre blouse piece.",
          weight: 900,
          status: ProductStatus.PUBLISHED,
          images: [
            {
              url: `${storefrontUrl}/products/kanjeevaram-gold-silk-saree.jpg`,
            },
          ],
          options: [
            {
              id: fabricOption.id,
              value_ids: [
                valueId(fabricOption, "Pure Silk"),
              ],
            },
            {
              id: colorOption.id,
              value_ids: [
                valueId(colorOption, "Black"),
              ],
            },
          ],
          variants: [
            {
              title: "Pure Silk / Black",
              sku: "SAREE-KANJEE-BLACK",
              options: {
                Fabric: "Pure Silk",
                Color: "Black",
              },
              manage_inventory: false,
              prices: [
                {
                  amount: 15999,
                  currency_code: "inr",
                },
                {
                  amount: 192,
                  currency_code: "usd",
                },
                {
                  amount: 179,
                  currency_code: "eur",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
      ],
    },
  });

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Bandhani Festive Saree | Traditional Tie-Dye | Mirror Work",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Sarees")?.id!,
            categoryResult.find((cat) => cat.name === "Festive Collection")?.id!,
          ],
          description:
            "A vibrant teal Bandhani saree featuring the ancient tie-and-dye technique from Gujarat and Rajasthan. The intricate dot patterns are hand-tied to create beautiful geometric and floral motifs across the body. Finished with a contrasting border featuring traditional mirror work and embroidered detailing. This lightweight saree is perfect for Navratri, Diwali, and festive celebrations. Saree length: 5.5 metres with 0.8 metre blouse piece.",
          weight: 500,
          status: ProductStatus.PUBLISHED,
          images: [
            {
              url: `${storefrontUrl}/products/bandhani-teal-saree.jpg`,
            },
          ],
          options: [
            {
              id: fabricOption.id,
              value_ids: [
                valueId(fabricOption, "Cotton Silk"),
              ],
            },
            {
              id: colorOption.id,
              value_ids: [
                valueId(colorOption, "Teal"),
              ],
            },
          ],
          variants: [
            {
              title: "Cotton Silk / Teal",
              sku: "SAREE-BANDHANI-TEAL",
              options: {
                Fabric: "Cotton Silk",
                Color: "Teal",
              },
              manage_inventory: false,
              prices: [
                {
                  amount: 6999,
                  currency_code: "inr",
                },
                {
                  amount: 85,
                  currency_code: "usd",
                },
                {
                  amount: 79,
                  currency_code: "eur",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
      ],
    },
  });

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Kalamkari Bloom Silk Saree | Hand-Painted Florals | Artisan Craft",
          collection_id: collection.id,
          category_ids: [
            categoryResult.find((cat) => cat.name === "Silk Sarees")?.id!,
            categoryResult.find((cat) => cat.name === "Festive Collection")?.id!,
          ],
          description:
            "A luxurious teal silk saree showcasing the ancient Kalamkari art form with large hand-painted floral motifs in pink, cream, and gold tones. Each bloom is individually painted using natural dyes and traditional brush techniques from Machilipatnam and Srikalahasti. The rich teal base provides a stunning canvas for the organic floral patterns that flow across the drape. A masterpiece of Indian textile artistry, perfect for art exhibitions, cultural events, and elegant gatherings. Saree length: 5.5 metres with 0.8 metre blouse piece.",
          weight: 700,
          status: ProductStatus.PUBLISHED,
          images: [
            {
              url: `${storefrontUrl}/products/kalamkari-bloom-silk-saree.jpg`,
            },
          ],
          options: [
            {
              id: fabricOption.id,
              value_ids: [
                valueId(fabricOption, "Pure Silk"),
                valueId(fabricOption, "Art Silk"),
              ],
            },
            {
              id: colorOption.id,
              value_ids: [
                valueId(colorOption, "Teal"),
              ],
            },
          ],
          variants: [
            {
              title: "Pure Silk / Teal",
              sku: "SAREE-KALAMKARI-SILK",
              options: {
                Fabric: "Pure Silk",
                Color: "Teal",
              },
              manage_inventory: false,
              prices: [
                {
                  amount: 11999,
                  currency_code: "inr",
                },
                {
                  amount: 145,
                  currency_code: "usd",
                },
                {
                  amount: 135,
                  currency_code: "eur",
                },
              ],
            },
            {
              title: "Art Silk / Teal",
              sku: "SAREE-KALAMKARI-ART",
              options: {
                Fabric: "Art Silk",
                Color: "Teal",
              },
              manage_inventory: false,
              prices: [
                {
                  amount: 4999,
                  currency_code: "inr",
                },
                {
                  amount: 60,
                  currency_code: "usd",
                },
                {
                  amount: 55,
                  currency_code: "eur",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
      ],
    },
  });

  logger.info("Finished seeding product data.");
}
