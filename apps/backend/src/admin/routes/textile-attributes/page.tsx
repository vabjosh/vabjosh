import { defineRouteConfig } from "@medusajs/admin-sdk";
import { SparklesMini } from "@medusajs/icons";
import {
  Badge,
  Container,
  Heading,
  Table,
  Text,
  Toaster,
} from "@medusajs/ui";
import { useTextileAttributes } from "../../hooks/api";

const TYPE_LABELS: Record<string, string> = {
  text: "Text",
  number: "Number",
  select: "Single Select",
  multi_select: "Multi Select",
  boolean: "Yes/No",
};

const TextileAttributesPage = () => {
  const { data, isPending } = useTextileAttributes();

  return (
    <>
      <Container className="flex flex-col p-0 overflow-hidden">
        <div className="p-6 flex justify-between">
          <div>
            <Heading className="font-sans font-medium h1-core">
              Textile Attributes
            </Heading>
            <Text className="text-ui-fg-subtle mt-1">
              Manage configurable product attributes for textile and apparel
              products.
            </Text>
          </div>
        </div>
        {isPending && (
          <div className="p-6">
            <Text>Loading attributes...</Text>
          </div>
        )}
        {data?.textile_attributes && (
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>Name</Table.HeaderCell>
                <Table.HeaderCell>Code</Table.HeaderCell>
                <Table.HeaderCell>Type</Table.HeaderCell>
                <Table.HeaderCell>Unit</Table.HeaderCell>
                <Table.HeaderCell>Values</Table.HeaderCell>
                <Table.HeaderCell>Filterable</Table.HeaderCell>
                <Table.HeaderCell>Required</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {data.textile_attributes.map((attr) => (
                <Table.Row key={attr.id}>
                  <Table.Cell>
                    <Text className="font-medium">{attr.name}</Text>
                    {attr.description && (
                      <Text className="text-ui-fg-subtle text-xs">
                        {attr.description}
                      </Text>
                    )}
                  </Table.Cell>
                  <Table.Cell>
                    <code className="text-xs bg-ui-bg-subtle px-1.5 py-0.5 rounded">
                      {attr.code}
                    </code>
                  </Table.Cell>
                  <Table.Cell>
                    {TYPE_LABELS[attr.type] ?? attr.type}
                  </Table.Cell>
                  <Table.Cell>{attr.unit ?? "—"}</Table.Cell>
                  <Table.Cell>
                    {attr.values?.length > 0 ? (
                      <div className="flex flex-wrap gap-1 max-w-[300px]">
                        {attr.values.slice(0, 5).map((v) => (
                          <Badge key={v.id} size="xsmall" color="grey">
                            {v.label ?? v.value}
                          </Badge>
                        ))}
                        {attr.values.length > 5 && (
                          <Badge size="xsmall" color="blue">
                            +{attr.values.length - 5} more
                          </Badge>
                        )}
                      </div>
                    ) : (
                      "—"
                    )}
                  </Table.Cell>
                  <Table.Cell>
                    <Badge
                      size="xsmall"
                      color={attr.is_filterable ? "green" : "grey"}
                    >
                      {attr.is_filterable ? "Yes" : "No"}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge
                      size="xsmall"
                      color={attr.is_required ? "orange" : "grey"}
                    >
                      {attr.is_required ? "Yes" : "No"}
                    </Badge>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        )}
        {data?.count === 0 && (
          <div className="p-6">
            <Text className="text-ui-fg-subtle">
              No textile attributes configured. Run the textile attributes seed
              to populate defaults.
            </Text>
          </div>
        )}
      </Container>
      <Toaster />
    </>
  );
};

export const config = defineRouteConfig({
  label: "Textile Attributes",
  icon: SparklesMini,
});

export default TextileAttributesPage;
