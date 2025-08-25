import { Router } from 'express';
import { 
  homePage, 
  postCreateUser, 
  getEditUser,      // <-- THÊM VÀO
  postEditUser,     // <-- THÊM VÀO
  deleteUser        // <-- THÊM VÀO
} from '../controllers/userController';

const router = Router();

router.get('/', homePage);
router.post('/create-user', postCreateUser);

// Edit User
router.get('/edit/:id', getEditUser);
router.post('/edit/:id', postEditUser);

// Delete User
router.post('/delete/:id', deleteUser);

export default router;
