import { Router } from "express";
import adminAccountRouter from "../admins/adminAccount.route.ts"
import rolesRouter from "./roles.route.ts"
import permissionsRouter from "./permissions.route.ts"
const router = Router();

router.use("/accounts", adminAccountRouter);
router.use("/roles", rolesRouter);
router.use("/permissions", permissionsRouter);
export default router;