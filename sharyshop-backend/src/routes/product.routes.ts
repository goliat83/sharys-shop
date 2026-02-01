import { Router } from 'express';
import {
  getProducts,
  getProduct,
  getProductBySlug,
  searchProducts,
  getFeaturedProducts,
  getNewProducts,
  getRelatedProducts
} from '../controllers/product.controller';

const router = Router();

router.get('/', getProducts);
router.get('/search', searchProducts);
router.get('/featured', getFeaturedProducts);
router.get('/new', getNewProducts);
router.get('/slug/:slug', getProductBySlug);
router.get('/:id', getProduct);
router.get('/:id/related', getRelatedProducts);

export default router;
