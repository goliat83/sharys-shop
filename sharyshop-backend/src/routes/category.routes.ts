import { Router } from 'express';
import { getCategories, getCategory, getCategoryBySlug } from '../controllers/category.controller';

const router = Router();

router.get('/', getCategories);
router.get('/slug/:slug', getCategoryBySlug);
router.get('/:id', getCategory);

export default router;
