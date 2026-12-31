import { Router  } from "express";
import { DeletePermissionController, GetAllPermissionController, GetPermissionController, PostPermissionController, PutPermissionController } from "../../controllers/admins/permission.controller.ts";

const route = Router();

route.get("/", GetAllPermissionController);
route.post("/", PostPermissionController);
route.get("/:id", GetPermissionController);
route.put("/:id", PutPermissionController);
route.delete("/:id", DeletePermissionController);
export default route;