import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const productService = req.scope.resolve(Modules.PRODUCT);
  const { limit = 20, offset = 0 } = req.query as any;

  const [products, count] = await productService.listAndCountProducts(
    { status: "published" },
    {
      take: Number(limit),
      skip: Number(offset),
      order: { created_at: "DESC" },
    }
  );

  const productStats = products.map((p: any) => ({
    id: p.id,
    title: p.title,
    status: p.status,
    variants_count: p.variants?.length || 0,
    created_at: p.created_at,
    collection_id: p.collection_id,
    type_id: p.type_id,
  }));

  res.json({
    products: productStats,
    count,
    offset: Number(offset),
    limit: Number(limit),
  });
}
