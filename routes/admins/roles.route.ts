import { Router } from "express";
import { 
  DeleteRoleController,
  GetAllRoleController, 
  GetRoleController, 
  PostRoleController,
  PostRoleV1Controller,
  PutRoleController
} from "../../controllers/admins/roles.controller.ts"
const router = Router();

router.post("/", PostRoleController);
router.post("/v1",  PostRoleV1Controller);

router.get("/", GetAllRoleController);
router.get("/:id", GetRoleController);

router.put("/:id", PutRoleController);
router.delete("/:id", DeleteRoleController);
export default router;