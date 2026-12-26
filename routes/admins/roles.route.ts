import { Router } from "express";
import { 
  DeleteRoleController,
  GetAllRoleController, 
  GetRoleController, 
  PostRoleController,
  PutRoleController
} from "../../controllers/admins/roles.controller.ts"
const router = Router();

router.post("/", PostRoleController);
router.get("/", GetAllRoleController);
router.get("/:id", GetRoleController);
router.put("/:id", PutRoleController);
router.delete("/:id", DeleteRoleController);
export default router;