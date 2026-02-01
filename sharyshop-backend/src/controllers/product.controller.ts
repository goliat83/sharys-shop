import { Request, Response, NextFunction } from 'express';
import { prisma } from '../services/prisma';
import { productFiltersSchema } from '../utils/validation';
import { AppError } from '../middleware/errorHandler';
import { Prisma } from '@prisma/client';

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const filters = productFiltersSchema.parse(req.query);
    const { type, gender, size, minPrice, maxPrice, featured, isNew, categoryId, search, sort, page, limit } = filters;

    const where: Prisma.ProductWhereInput = {};

    if (type) where.type = type;
    if (gender) where.gender = gender;
    if (size) where.size = size;
    if (featured !== undefined) where.featured = featured;
    if (isNew !== undefined) where.isNew = isNew;
    if (categoryId) where.categoryId = categoryId;

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } }
      ];
    }

    let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    else if (sort === 'price_desc') orderBy = { price: 'desc' };
    else if (sort === 'name_asc') orderBy = { name: 'asc' };
    else if (sort === 'name_desc') orderBy = { name: 'desc' };
    else if (sort === 'newest') orderBy = { createdAt: 'desc' };

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: true },
        orderBy,
        skip,
        take: limit
      }),
      prisma.product.count({ where })
    ]);

    res.json({
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true }
    });

    if (!product) {
      throw new AppError(404, 'Product not found');
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const getProductBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: { category: true }
    });

    if (!product) {
      throw new AppError(404, 'Product not found');
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const searchProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      throw new AppError(400, 'Search query is required');
    }

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: q } },
          { description: { contains: q } }
        ]
      },
      include: { category: true },
      take: 20
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getFeaturedProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await prisma.product.findMany({
      where: { featured: true },
      include: { category: true },
      take: 8
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getNewProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await prisma.product.findMany({
      where: { isNew: true },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      take: 8
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getRelatedProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      select: { categoryId: true, type: true }
    });

    if (!product) {
      throw new AppError(404, 'Product not found');
    }

    const relatedProducts = await prisma.product.findMany({
      where: {
        OR: [
          { categoryId: product.categoryId },
          { type: product.type }
        ],
        NOT: { id }
      },
      include: { category: true },
      take: 4
    });

    res.json(relatedProducts);
  } catch (error) {
    next(error);
  }
};
