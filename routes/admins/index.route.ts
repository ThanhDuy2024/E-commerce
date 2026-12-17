import { Router, type Request, type Response } from "express";
import adminAccountRouter from "../admins/adminAccount.route.ts"
const router = Router();

router.use("/accounts", adminAccountRouter);

export default router;