import {
  Badge,
  Button,
  Container,
  Heading,
  Label,
  Select,
  Switch,
  Text,
  Textarea,
  toast,
} from "@medusajs/ui";
import { useState } from "react";
import { sdk } from "../../../lib/client";
import { useQueryClient } from "@tanstack/react-query";
import { storeBrandingQueryKey } from "../../../hooks/api";

const POLICY_TYPES = [
  { value: "return_policy", label: "Return Policy" },
  { value: "shipping_policy", label: "Shipping Policy" },
  { value: "terms_and_conditions", label: "Terms & Conditions" },
  { value: "privacy_policy", label: "Privacy Policy" },
  { value: "refund_policy", label: "Refund Policy" },
  { value: "cancellation_policy", label: "Cancellation Policy" },
  { value: "other", label: "Other" },
] as const;

type Policy = {
  id: string;
  type: string;
  title: string;
  content: string;
  is_published: boolean;
  locale: string;
};

type PolicyEditorProps = {
  policy: Policy;
  brandingId: string;
  onSaved: () => void;
};

const PolicyEditor = ({ policy, brandingId, onSaved }: PolicyEditorProps) => {
  const [content, setContent] = useState(policy.content);
  const [isPublished, setIsPublished] = useState(policy.is_published);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await sdk.client.fetch(`/admin/store-branding/${brandingId}`, {
        method: "POST",
        body: { policies: [{ id: policy.id, content, is_published: isPublished }] },
      });
      toast.success(`${policy.title} updated`);
      onSaved();
    } catch {
      toast.error(`Failed to update ${policy.title}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="border border-ui-border-base rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Text className="font-medium">{policy.title}</Text>
          <Badge color={isPublished ? "green" : "grey"} size="xsmall">
            {isPublished ? "Published" : "Draft"}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor={`publish-${policy.id}`} className="text-sm">
            Published
          </Label>
          <Switch
            id={`publish-${policy.id}`}
            checked={isPublished}
            onCheckedChange={setIsPublished}
          />
        </div>
      </div>
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
        className="mb-3"
        placeholder={`Enter ${policy.title.toLowerCase()} content...`}
      />
      <div className="flex justify-end">
        <Button
          variant="secondary"
          size="small"
          onClick={handleSave}
          isLoading={saving}
        >
          Save Policy
        </Button>
      </div>
    </div>
  );
};

export const BrandingPoliciesSection = ({
  policies,
  brandingId,
}: {
  policies: Policy[];
  brandingId: string;
}) => {
  const queryClient = useQueryClient();

  const handleSaved = () => {
    queryClient.invalidateQueries({
      queryKey: storeBrandingQueryKey.detail(brandingId),
    });
  };

  const policyTypeLabel = (type: string) =>
    POLICY_TYPES.find((pt) => pt.value === type)?.label ?? type;

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex items-center justify-between">
        <Heading level="h2">Store Policies</Heading>
        <Text className="text-ui-fg-subtle text-sm">
          {policies.filter((p) => p.is_published).length} of {policies.length} published
        </Text>
      </div>
      <Text className="text-ui-fg-subtle">
        Manage your store policies. Only published policies are visible on the storefront.
        Required under Indian Consumer Protection (E-Commerce) Rules, 2020 and DPDP Act, 2023.
      </Text>
      <div className="flex flex-col gap-4">
        {policies.map((policy) => (
          <PolicyEditor
            key={policy.id}
            policy={policy}
            brandingId={brandingId}
            onSaved={handleSaved}
          />
        ))}
      </div>
    </div>
  );
};
