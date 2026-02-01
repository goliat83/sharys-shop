import { Request, Response, NextFunction } from 'express';
import { prisma } from '../services/prisma';
import { addToCartSchema, updateCartSchema } from '../utils/validation';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

export const getCart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId!;

    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          include: { category: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    const total = cartItems.reduce((sum, item) => {
      return sum + (Number(item.product.price) * item.quantity);
    }, 0);

    res.json({ items: cartItems, total });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId!;
    const { productId, quantity } = addToCartSchema.parse(req.body);

    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      throw new AppError(404, 'Product not found');
    }

    if (product.stock < quantity) {
      throw new AppError(400, `Only ${product.stock} items available in stock`);
    }

    const existingItem = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } }
    });

    let cartItem;
    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (product.stock < newQuantity) {
        throw new AppError(400, `Only ${product.stock} items available in stock`);
      }

      cartItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity },
        include: { product: { include: { category: true } } }
      });
    } else {
      cartItem = await prisma.cartItem.create({
        data: { userId, productId, quantity },
        include: { product: { include: { category: true } } }
      });
    }

    res.status(201).json(cartItem);
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId!;
    const { itemId } = req.params;
    const { quantity } = updateCartSchema.parse(req.body);

    const cartItem = await prisma.cartItem.findUnique({
      where: { id: itemId },
      include: { product: true }
    });

    if (!cartItem || cartItem.userId !== userId) {
      throw new AppError(404, 'Cart item not found');
    }

    if (cartItem.product.stock < quantity) {
      throw new AppError(400, `Only ${cartItem.product.stock} items available in stock`);
    }

    const updatedItem = await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
      include: { product: { include: { category: true } } }
    });

    res.json(updatedItem);
  } catch (error) {
    next(error);
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId!;
    const { itemId } = req.params;

    const cartItem = await prisma.cartItem.findUnique({
      where: { id: itemId }
    });

    if (!cartItem || cartItem.userId !== userId) {
      throw new AppError(404, 'Cart item not found');
    }

    await prisma.cartItem.delete({ where: { id: itemId } });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId!;

    await prisma.cartItem.deleteMany({ where: { userId } });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
