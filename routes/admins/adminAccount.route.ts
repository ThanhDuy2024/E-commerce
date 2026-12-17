import { Router, type Request, type Response } from "express";
import { GetAdminAccountController } from "../../controllers/admins/adminAccount.controller.ts";
const router = Router();

router.get("/", GetAdminAccountController)
export default router;
