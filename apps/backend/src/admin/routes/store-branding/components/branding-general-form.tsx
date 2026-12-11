import { Button, Heading, Input, Label, Text, Textarea, toast } from "@medusajs/ui";
import { useState } from "react";
import { useUpdateStoreBranding } from "../../../hooks/api";

type BrandingData = {
  id: string;
  business_name: string;
  store_name: string;
  store_description: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  support_email: string | null;
  support_phone: string | null;
  business_address: string | null;
  business_city: string | null;
  business_state: string | null;
  business_zip: string | null;
  business_country: string | null;
  gstin: string | null;
  grievance_officer_name: string | null;
  grievance_officer_email: string | null;
  grievance_officer_phone: string | null;
};

export const BrandingGeneralForm = ({ branding }: { branding: BrandingData }) => {
  const [form, setForm] = useState({
    business_name: branding.business_name ?? "",
    store_name: branding.store_name ?? "",
    store_description: branding.store_description ?? "",
    contact_email: branding.contact_email ?? "",
    contact_phone: branding.contact_phone ?? "",
    support_email: branding.support_email ?? "",
    support_phone: branding.support_phone ?? "",
    business_address: branding.business_address ?? "",
    business_city: branding.business_city ?? "",
    business_state: branding.business_state ?? "",
    business_zip: branding.business_zip ?? "",
    business_country: branding.business_country ?? "",
    gstin: branding.gstin ?? "",
    grievance_officer_name: branding.grievance_officer_name ?? "",
    grievance_officer_email: branding.grievance_officer_email ?? "",
    grievance_officer_phone: branding.grievance_officer_phone ?? "",
  });

  const { mutateAsync, isPending } = useUpdateStoreBranding(branding.id);

  const handleSave = async () => {
    try {
      await mutateAsync(form);
      toast.success("Branding updated successfully");
    } catch {
      toast.error("Failed to update branding");
    }
  };

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="flex flex-col gap-y-6">
      <div>
        <Heading level="h2" className="mb-4">
          General Information
        </Heading>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="business_name">Business Name</Label>
            <Input id="business_name" value={form.business_name} onChange={set("business_name")} />
          </div>
          <div>
            <Label htmlFor="store_name">Store Name</Label>
            <Input id="store_name" value={form.store_name} onChange={set("store_name")} />
          </div>
          <div className="col-span-2">
            <Label htmlFor="store_description">Store Description</Label>
            <Textarea
              id="store_description"
              value={form.store_description}
              onChange={set("store_description")}
              rows={3}
            />
          </div>
        </div>
      </div>

      <div>
        <Heading level="h2" className="mb-4">
          Contact Details
        </Heading>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="contact_email">Contact Email</Label>
            <Input id="contact_email" type="email" value={form.contact_email} onChange={set("contact_email")} />
          </div>
          <div>
            <Label htmlFor="contact_phone">Contact Phone</Label>
            <Input id="contact_phone" value={form.contact_phone} onChange={set("contact_phone")} />
          </div>
          <div>
            <Label htmlFor="support_email">Support Email</Label>
            <Input id="support_email" type="email" value={form.support_email} onChange={set("support_email")} />
          </div>
          <div>
            <Label htmlFor="support_phone">Support Phone</Label>
            <Input id="support_phone" value={form.support_phone} onChange={set("support_phone")} />
          </div>
        </div>
      </div>

      <div>
        <Heading level="h2" className="mb-4">
          Business Address
        </Heading>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Label htmlFor="business_address">Address</Label>
            <Input id="business_address" value={form.business_address} onChange={set("business_address")} />
          </div>
          <div>
            <Label htmlFor="business_city">City</Label>
            <Input id="business_city" value={form.business_city} onChange={set("business_city")} />
          </div>
          <div>
            <Label htmlFor="business_state">State</Label>
            <Input id="business_state" value={form.business_state} onChange={set("business_state")} />
          </div>
          <div>
            <Label htmlFor="business_zip">PIN Code</Label>
            <Input id="business_zip" value={form.business_zip} onChange={set("business_zip")} />
          </div>
          <div>
            <Label htmlFor="business_country">Country</Label>
            <Input id="business_country" value={form.business_country} onChange={set("business_country")} />
          </div>
        </div>
      </div>

      <div>
        <Heading level="h2" className="mb-4">
          India Compliance
        </Heading>
        <Text className="text-ui-fg-subtle mb-3">
          Required under Indian GST and consumer protection regulations.
        </Text>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="gstin">GSTIN</Label>
            <Input id="gstin" value={form.gstin} onChange={set("gstin")} placeholder="22AAAAA0000A1Z5" />
          </div>
          <div />
          <div>
            <Label htmlFor="grievance_officer_name">Grievance Officer Name</Label>
            <Input
              id="grievance_officer_name"
              value={form.grievance_officer_name}
              onChange={set("grievance_officer_name")}
            />
          </div>
          <div>
            <Label htmlFor="grievance_officer_email">Grievance Officer Email</Label>
            <Input
              id="grievance_officer_email"
              type="email"
              value={form.grievance_officer_email}
              onChange={set("grievance_officer_email")}
            />
          </div>
          <div>
            <Label htmlFor="grievance_officer_phone">Grievance Officer Phone</Label>
            <Input
              id="grievance_officer_phone"
              value={form.grievance_officer_phone}
              onChange={set("grievance_officer_phone")}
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
