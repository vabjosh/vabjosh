import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Palette } from "@medusajs/icons";
import { Container, Heading, Tabs, Text, Toaster } from "@medusajs/ui";
import { useStoreBrandings } from "../../hooks/api";
import {
  BrandingGeneralForm,
  BrandingAppearanceForm,
  BrandingSocialForm,
  BrandingPoliciesSection,
} from "./components";

const StoreBrandingPage = () => {
  const { data, isPending } = useStoreBrandings();

  const branding = data?.store_brandings?.[0];

  if (isPending) {
    return (
      <Container className="p-6">
        <Text>Loading store branding...</Text>
      </Container>
    );
  }

  if (!branding) {
    return (
      <Container className="p-6">
        <Heading className="font-sans font-medium h1-core mb-2">
          Store Branding
        </Heading>
        <Text className="text-ui-fg-subtle">
          No branding configuration found. Run the India market seed to create
          the default branding.
        </Text>
      </Container>
    );
  }

  return (
    <>
      <Container className="p-6">
        <div className="mb-6">
          <Heading className="font-sans font-medium h1-core">
            Store Branding
          </Heading>
          <Text className="text-ui-fg-subtle mt-1">
            Configure your store&apos;s branding, appearance, and policies.
          </Text>
        </div>

        <Tabs defaultValue="general">
          <Tabs.List>
            <Tabs.Trigger value="general">General</Tabs.Trigger>
            <Tabs.Trigger value="appearance">Appearance</Tabs.Trigger>
            <Tabs.Trigger value="social">Social</Tabs.Trigger>
            <Tabs.Trigger value="policies">Policies</Tabs.Trigger>
          </Tabs.List>
          <div className="mt-6">
            <Tabs.Content value="general">
              <BrandingGeneralForm branding={branding} />
            </Tabs.Content>
            <Tabs.Content value="appearance">
              <BrandingAppearanceForm branding={branding} />
            </Tabs.Content>
            <Tabs.Content value="social">
              <BrandingSocialForm branding={branding} />
            </Tabs.Content>
            <Tabs.Content value="policies">
              <BrandingPoliciesSection
                policies={branding.policies ?? []}
                brandingId={branding.id}
              />
            </Tabs.Content>
          </div>
        </Tabs>
      </Container>
      <Toaster />
    </>
  );
};

export const config = defineRouteConfig({
  label: "Store Branding",
  icon: Palette,
});

export default StoreBrandingPage;
