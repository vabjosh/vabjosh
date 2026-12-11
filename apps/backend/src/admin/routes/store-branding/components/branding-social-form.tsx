import { Button, Heading, Input, Label, toast } from "@medusajs/ui";
import { useState } from "react";
import { useUpdateStoreBranding } from "../../../hooks/api";

type SocialData = {
  id: string;
  social_facebook: string | null;
  social_instagram: string | null;
  social_twitter: string | null;
  social_youtube: string | null;
  social_linkedin: string | null;
  social_pinterest: string | null;
};

export const BrandingSocialForm = ({ branding }: { branding: SocialData }) => {
  const [form, setForm] = useState({
    social_facebook: branding.social_facebook ?? "",
    social_instagram: branding.social_instagram ?? "",
    social_twitter: branding.social_twitter ?? "",
    social_youtube: branding.social_youtube ?? "",
    social_linkedin: branding.social_linkedin ?? "",
    social_pinterest: branding.social_pinterest ?? "",
  });

  const { mutateAsync, isPending } = useUpdateStoreBranding(branding.id);

  const handleSave = async () => {
    try {
      const payload = Object.fromEntries(
        Object.entries(form).map(([k, v]) => [k, v || null])
      );
      await mutateAsync(payload);
      toast.success("Social links updated successfully");
    } catch {
      toast.error("Failed to update social links");
    }
  };

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="flex flex-col gap-y-6">
      <Heading level="h2">Social Media Links</Heading>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="social_facebook">Facebook</Label>
          <Input id="social_facebook" value={form.social_facebook} onChange={set("social_facebook")} placeholder="https://facebook.com/..." />
        </div>
        <div>
          <Label htmlFor="social_instagram">Instagram</Label>
          <Input id="social_instagram" value={form.social_instagram} onChange={set("social_instagram")} placeholder="https://instagram.com/..." />
        </div>
        <div>
          <Label htmlFor="social_twitter">Twitter / X</Label>
          <Input id="social_twitter" value={form.social_twitter} onChange={set("social_twitter")} placeholder="https://x.com/..." />
        </div>
        <div>
          <Label htmlFor="social_youtube">YouTube</Label>
          <Input id="social_youtube" value={form.social_youtube} onChange={set("social_youtube")} placeholder="https://youtube.com/..." />
        </div>
        <div>
          <Label htmlFor="social_linkedin">LinkedIn</Label>
          <Input id="social_linkedin" value={form.social_linkedin} onChange={set("social_linkedin")} placeholder="https://linkedin.com/..." />
        </div>
        <div>
          <Label htmlFor="social_pinterest">Pinterest</Label>
          <Input id="social_pinterest" value={form.social_pinterest} onChange={set("social_pinterest")} placeholder="https://pinterest.com/..." />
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
