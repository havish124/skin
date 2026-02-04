import express from 'express';
import { z } from 'zod';
import { prisma } from '../index.js';
import { createError } from '../middleware/errorHandler.js';

const router = express.Router();

// Validation schemas
const productFiltersSchema = z.object({
  concerns: z.array(z.string()).optional(),
  productType: z.string().optional(),
  ingredients: z.object({
    include: z.array(z.string()).optional(),
    exclude: z.array(z.string()).optional(),
  }).optional(),
  priceRange: z.object({
    min: z.number().min(0),
    max: z.number().min(0),
  }).optional(),
  availability: z.enum(['in_stock', 'all']).optional(),
});

const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
});

const sortSchema = z.object({
  field: z.enum(['featured', 'newest', 'price_low', 'price_high', 'rating']),
  direction: z.enum(['asc', 'desc']).default('desc'),
});

// GET /api/products - Get products with filtering and pagination
router.get('/', async (req, res, next) => {
  try {
    const filters = productFiltersSchema.parse(req.query);
    const pagination = paginationSchema.parse(req.query);
    const sort = sortSchema.parse(req.query);

    const where: any = {
      status: 'PUBLISHED',
    };

    // Apply filters
    if (filters.concerns && filters.concerns.length > 0) {
      where.concerns = {
        hasSome: filters.concerns,
      };
    }

    if (filters.productType) {
      where.productType = {
        contains: filters.productType,
        mode: 'insensitive',
      };
    }

    if (filters.priceRange) {
      where.price = {
        gte: filters.priceRange.min,
        lte: filters.priceRange.max,
      };
    }

    if (filters.availability === 'in_stock') {
      where.stockQty = {
        gt: 0,
      };
    }

    // Apply sorting
    let orderBy: any = { createdAt: 'desc' };
    switch (sort.field) {
      case 'price_low':
        orderBy = { price: 'asc' };
        break;
      case 'price_high':
        orderBy = { price: 'desc' };
        break;
      case 'rating':
        orderBy = { reviews: { _avg: { rating: 'desc' } } };
        break;
      case 'newest':
        orderBy = { createdAt: 'desc' };
        break;
      case 'featured':
      default:
        orderBy = { createdAt: 'desc' };
        break;
    }

    const skip = (pagination.page - 1) * pagination.limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: pagination.limit,
        include: {
          reviews: {
            select: {
              rating: true,
            },
          },
          _count: {
            select: {
              reviews: true,
            },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    // Calculate average rating for each product
    const productsWithRating = products.map(product => ({
      ...product,
      averageRating: product.reviews.length > 0
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0,
      reviewCount: product._count.reviews,
      reviews: undefined,
      _count: undefined,
    }));

    res.json({
      data: productsWithRating,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        totalPages: Math.ceil(total / pagination.limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:slug - Get single product by slug
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        reviews: {
          where: { status: 'APPROVED' },
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: {
            reviews: true,
          },
        },
      },
    });

    if (!product) {
      throw createError('Product not found', 404);
    }

    if (product.status !== 'PUBLISHED') {
      throw createError('Product not available', 404);
    }

    // Calculate average rating
    const averageRating = product.reviews.length > 0
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0;

    const responseProduct = {
      ...product,
      averageRating,
      reviewCount: product._count.reviews,
    };

    res.json({ product: responseProduct });
  } catch (error) {
    next(error);
  }
});

// GET /api/products/search - Search products
router.get('/search', async (req, res, next) => {
  try {
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      throw createError('Search query is required', 400);
    }

    const pagination = paginationSchema.parse(req.query);

    const where = {
      AND: [
        {
          status: 'PUBLISHED',
        },
        {
          OR: [
            {
              title: {
                contains: q,
                mode: 'insensitive',
              },
            },
            {
              description: {
                contains: q,
                mode: 'insensitive',
              },
            },
            {
              tags: {
                hasSome: [q],
              },
            },
            {
              ingredients: {
                some: {
                  name: {
                    contains: q,
                    mode: 'insensitive',
                  },
                },
              },
            },
          ],
        },
      ],
    };

    const skip = (pagination.page - 1) * pagination.limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: pagination.limit,
        include: {
          reviews: {
            select: {
              rating: true,
            },
          },
          _count: {
            select: {
              reviews: true,
            },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    const productsWithRating = products.map(product => ({
      ...product,
      averageRating: product.reviews.length > 0
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0,
      reviewCount: product._count.reviews,
      reviews: undefined,
      _count: undefined,
    }));

    res.json({
      data: productsWithRating,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        totalPages: Math.ceil(total / pagination.limit),
      },
      query: q,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/collections - Get all collections
router.get('/collections', async (req, res, next) => {
  try {
    const collections = await prisma.collection.findMany({
      include: {
        products: {
          where: { status: 'PUBLISHED' },
          include: {
            reviews: {
              select: {
                rating: true,
              },
            },
            _count: {
              select: {
                reviews: true,
              },
            },
          },
        },
      },
    });

    const collectionsWithProductData = collections.map(collection => ({
      ...collection,
      products: collection.products.map(product => ({
        ...product,
        averageRating: product.reviews.length > 0
          ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
          : 0,
        reviewCount: product._count.reviews,
        reviews: undefined,
        _count: undefined,
      })),
    }));

    res.json({ collections: collectionsWithProductData });
  } catch (error) {
    next(error);
  }
});

// GET /api/collections/:slug - Get single collection by slug
router.get('/collections/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    const collection = await prisma.collection.findUnique({
      where: { slug },
      include: {
        products: {
          where: { status: 'PUBLISHED' },
          include: {
            reviews: {
              select: {
                rating: true,
              },
            },
            _count: {
              select: {
                reviews: true,
              },
            },
          },
        },
      },
    });

    if (!collection) {
      throw createError('Collection not found', 404);
    }

    const productsWithRating = collection.products.map(product => ({
      ...product,
      averageRating: product.reviews.length > 0
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0,
      reviewCount: product._count.reviews,
      reviews: undefined,
      _count: undefined,
    }));

    res.json({
      collection: {
        ...collection,
        products: productsWithRating,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
