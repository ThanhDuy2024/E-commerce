import { Router } from "express";
import { 
  GetAllRoleController, 
  PostRoleController
} from "../../controllers/admins/roles.controller.ts"
const router = Router();

router.post("/", PostRoleController);
router.get("/", GetAllRoleController);

export default router;