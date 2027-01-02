import { Router } from "express";
import { 
  AdminAccountLoginController, 
  AdminAccountRegisterController, 
  GetAdminAccountController } 
from "../../controllers/admins/adminAccount.controller.ts";
import { adminMiddleware } from "../../middlewares/admin.middleware.ts";
const router = Router();

router.post("/register", AdminAccountRegisterController);
router.post("/login", AdminAccountLoginController);
router.get("/", adminMiddleware, GetAdminAccountController);
export default router;
