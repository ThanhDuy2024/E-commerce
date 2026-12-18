import { Router, type Request, type Response } from "express";
import adminAccountRouter from "../admins/adminAccount.route.ts"
import rolesRouter from "./roles.route.ts"
const router = Router();

router.use("/accounts", adminAccountRouter);
router.use("/roles", rolesRouter);
export default router;