import { Router } from 'express';
import { getUsers, getUser, patchUser, deleteUser } from '../controller/userController.js';
import { protect, authorizeRoles, ownProfileOrAdmin } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/', protect, authorizeRoles('ADMIN'), getUsers);
router.get('/:id', protect, ownProfileOrAdmin, getUser);
router.patch('/:id', protect, ownProfileOrAdmin, patchUser);
router.delete('/:id', protect, authorizeRoles('ADMIN'), deleteUser);
export default router;
