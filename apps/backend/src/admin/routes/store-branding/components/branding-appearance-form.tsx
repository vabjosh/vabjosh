import { Button, Heading, Input, Label, Text, toast } from "@medusajs/ui";
import { useState } from "react";
import { useUpdateStoreBranding } from "../../../hooks/api";

type AppearanceData = {
  id: string;
  logo_url: string | null;
  favicon_url: string | null;
  primary_color: string;
  secondary_color: string;
  accent_color: string | null;
  font_family: string;
  heading_font_family: string | null;
};

const ColorSwatch = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <div
      className="w-8 h-8 rounded border border-ui-border-base"
      style={{ backgroundColor: color }}
    />
    <Text className="text-ui-fg-subtle text-sm">{label}: {color}</Text>
  </div>
);

export const BrandingAppearanceForm = ({ branding }: { branding: AppearanceData }) => {
  const [form, setForm] = useState({
    logo_url: branding.logo_url ?? "",
    favicon_url: branding.favicon_url ?? "",
    primary_color: branding.primary_color ?? "#000000",
    secondary_color: branding.secondary_color ?? "#FFFFFF",
    accent_color: branding.accent_color ?? "",
    font_family: branding.font_family ?? "Noto Sans",
    heading_font_family: branding.heading_font_family ?? "",
  });

  const { mutateAsync, isPending } = useUpdateStoreBranding(branding.id);

  const handleSave = async () => {
    try {
      await mutateAsync({
        ...form,
        accent_color: form.accent_color || null,
        heading_font_family: form.heading_font_family || null,
        logo_url: form.logo_url || null,
        favicon_url: form.favicon_url || null,
      });
      toast.success("Appearance updated successfully");
    } catch {
      toast.error("Failed to update appearance");
    }
  };

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="flex flex-col gap-y-6">
      <div>
        <Heading level="h2" className="mb-4">
          Logo & Favicon
        </Heading>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="logo_url">Logo URL</Label>
            <Input id="logo_url" value={form.logo_url} onChange={set("logo_url")} placeholder="https://..." />
          </div>
          <div>
            <Label htmlFor="favicon_url">Favicon URL</Label>
            <Input
              id="favicon_url"
              value={form.favicon_url}
              onChange={set("favicon_url")}
              placeholder="https://..."
            />
          </div>
        </div>
      </div>

      <div>
        <Heading level="h2" className="mb-4">
          Colors
        </Heading>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label htmlFor="primary_color">Primary Color</Label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                id="primary_color_picker"
                value={form.primary_color}
                onChange={set("primary_color")}
                className="w-10 h-10 cursor-pointer rounded border border-ui-border-base"
              />
              <Input
                id="primary_color"
                value={form.primary_color}
                onChange={set("primary_color")}
                className="flex-1"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="secondary_color">Secondary Color</Label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                id="secondary_color_picker"
                value={form.secondary_color}
                onChange={set("secondary_color")}
                className="w-10 h-10 cursor-pointer rounded border border-ui-border-base"
              />
              <Input
                id="secondary_color"
                value={form.secondary_color}
                onChange={set("secondary_color")}
                className="flex-1"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="accent_color">Accent Color</Label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                id="accent_color_picker"
                value={form.accent_color || "#E94560"}
                onChange={set("accent_color")}
                className="w-10 h-10 cursor-pointer rounded border border-ui-border-base"
              />
              <Input
                id="accent_color"
                value={form.accent_color}
                onChange={set("accent_color")}
                className="flex-1"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-6">
          <ColorSwatch color={form.primary_color} label="Primary" />
          <ColorSwatch color={form.secondary_color} label="Secondary" />
          {form.accent_color && <ColorSwatch color={form.accent_color} label="Accent" />}
        </div>
      </div>

      <div>
        <Heading level="h2" className="mb-4">
          Typography
        </Heading>
        <Text className="text-ui-fg-subtle mb-3">
          Self-hosted Noto Sans and Noto Sans Devanagari are available for the storefront.
        </Text>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="font_family">Body Font Family</Label>
            <Input id="font_family" value={form.font_family} onChange={set("font_family")} />
          </div>
          <div>
            <Label htmlFor="heading_font_family">Heading Font Family</Label>
            <Input
              id="heading_font_family"
              value={form.heading_font_family}
              onChange={set("heading_font_family")}
              placeholder="Same as body font"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} isLoading={isPending}>
          Save Changes
        </Button>
      </div>
    </div>
  );
};
