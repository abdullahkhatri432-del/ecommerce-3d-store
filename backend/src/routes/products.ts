import { Router, type Request, type Response } from "express";
import { prisma } from "../index";

const router = Router();

// GET /api/products - List products with search, filter, pagination
router.get("/", async (req: Request, res: Response) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      sort = "createdAt-desc",
      page = "1",
      limit = "10",
    } = req.query;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: String(search), mode: "insensitive" } },
        { description: { contains: String(search), mode: "insensitive" } },
      ];
    }

    if (category) {
      where.category = String(category);
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }

    const sortBy = (sort as string).split("-");
    const order: any = {};
    order[sortBy[0]] = sortBy[1] === "asc" ? "asc" : "desc";

    const pageNum = Math.max(1, Number(page));
    const pageSize = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * pageSize;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: order,
        skip,
        take: pageSize,
        include: {
          cartItems: { take: 0 }, // exclude relation for list view
          orderItems: { take: 0 },
        },
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      data: products,
      total,
      page: pageNum,
      pages: Math.ceil(total / pageSize),
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products" });
  }
});

// GET /api/products/:slug - Get single product
router.get("/:slug", async (req: Request, res: Response) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: String(req.params.slug) },
      include: {
        cartItems: { take: 0 },
        orderItems: { take: 0 },
        Images: true,
      },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Error fetching product" });
  }
});

export default router;