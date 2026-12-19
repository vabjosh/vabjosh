import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { addToCartWorkflow } from "@medusajs/medusa/core-flows";
import { getCartApprovalStatus } from "../../utils/get-cart-approval-status";
import { CART_RULES_MODULE } from "../../modules/cart-rules";
import { FABRIC_SELLING_MODULE } from "../../modules/fabric-selling";

addToCartWorkflow.hooks.validate(async ({ input, cart }, { container }) => {
  const items = (input as any)?.items || [];
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  const {
    data: [queryCart],
  } = await query.graph({
    entity: "cart",
    fields: ["approvals.*"],
    filters: {
      id: cart.id,
    },
  });

  const { isPendingApproval } = getCartApprovalStatus(queryCart);

  if (isPendingApproval) {
    throw new Error("Cart is pending approval");
  }

  const cartRulesService = container.resolve(CART_RULES_MODULE);
  const fabricService = container.resolve(FABRIC_SELLING_MODULE);

  const isB2B = !!(cart as any).metadata?.company_id;

  const rules = await cartRulesService.listCartRules(
    { is_active: true },
    { order: { priority: "DESC" } }
  );

  for (const item of (items || [])) {
    const quantity = item.quantity || 1;
    const variantId = item.variant_id;

    for (const rule of rules) {
      const matchesVariant =
        !rule.variant_id || rule.variant_id === variantId;
      if (!matchesVariant) continue;

      switch (rule.rule_type) {
        case "moq":
          if (rule.min_quantity && quantity < rule.min_quantity) {
            throw new Error(
              rule.error_message ||
                `Minimum order quantity is ${rule.min_quantity}`
            );
          }
          break;

        case "order_multiple":
          if (rule.order_multiple && quantity % rule.order_multiple !== 0) {
            throw new Error(
              rule.error_message ||
                `Quantity must be a multiple of ${rule.order_multiple}`
            );
          }
          break;

        case "max_quantity":
          if (rule.max_quantity && quantity > rule.max_quantity) {
            throw new Error(
              rule.error_message ||
                `Maximum quantity is ${rule.max_quantity}`
            );
          }
          break;

        case "b2b_only":
          if (rule.b2b_only && !isB2B) {
            throw new Error(
              rule.error_message ||
                "This product is available only for B2B customers"
            );
          }
          break;

        case "wholesale_minimum":
          if (
            rule.wholesale_minimum_units &&
            isB2B &&
            quantity < rule.wholesale_minimum_units
          ) {
            throw new Error(
              rule.error_message ||
                `Wholesale minimum is ${rule.wholesale_minimum_units} units`
            );
          }
          break;
      }
    }

    if (item.metadata?.product_id) {
      try {
        const fabricConfigs = await fabricService.listFabricSellingConfigs({
          product_id: item.metadata.product_id,
        });
        const fabricConfig = fabricConfigs[0];
        if (fabricConfig && fabricConfig.sell_by_length) {
          if (
            fabricConfig.min_cut_length &&
            quantity < fabricConfig.min_cut_length
          ) {
            throw new Error(
              `Minimum cut length is ${fabricConfig.min_cut_length} ${fabricConfig.display_unit_label}`
            );
          }
          if (
            fabricConfig.max_cut_length &&
            quantity > fabricConfig.max_cut_length
          ) {
            throw new Error(
              `Maximum cut length is ${fabricConfig.max_cut_length} ${fabricConfig.display_unit_label}`
            );
          }
        }
      } catch {
        // no fabric config
      }
    }
  }

  return new StepResponse(undefined, null);
});
