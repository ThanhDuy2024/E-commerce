import { type Request, type Response } from "express";
import { prisma } from "../../configs/db.config.ts";
import { permissionNames } from "../../helpers/variable.helper.ts";
import { funcPagination } from "../../helpers/pagination.hepler.ts";
export const PostRoleController = async (req: Request, res: Response) => {
  try {
    const superAdminRole = await prisma.roles.upsert({
      where: { RoleName: String(req.body.roleName) },
      update: {},
      create: { RoleName: String(req.body.roleName), Status: "active" },
    });

    const permissions = await Promise.all(
      permissionNames.map((name) =>
        prisma.permissions.upsert({
          where: { PermissionName: name },
          update: {},
          create: { PermissionName: name, Status: "active" },
        })
      )
    );

    for (const perm of permissions) {
      await prisma.role_Permission.upsert({
        where: {
          RoleID_PermissionID: {
            RoleID: superAdminRole.ID,
            PermissionID: perm.ID,
          },
        },
        update: {},
        create: {
          RoleID: superAdminRole.ID,
          PermissionID: perm.ID,
        },
      });
    };

    res.status(200).json({
      status: true,
      msg: "Role has created!"
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server Error!"
    })
  }
}

export const GetAllRoleController = async (req: Request, res: Response) => {
  try {
    const query: any = {
      where: {},
      orderBy: {
        CreatedAt: "desc"
      },
      take: 10,
      skip: 0
    }
   
    if(req.query.createdAt) {
      query.orderBy.CreatedAt = String(req.query.createdAt);
    };

    if(String(req.query.search) !== '') {
      query.where.RoleName = {
        contains: String(req.query.search), mode: "insensitive"
      }
    };

    if(String(req.query.status) !== "all") {
      query.where.Status = String(req.query.status);
    }
    
    const totalRoles = await prisma.roles.count(query);
    
    const ansPagination = funcPagination(Number(totalRoles), Number(req.query.limit), Number(req.query.page));
    query.take = Number(req.query.limit);
    query.skip = Number(ansPagination.skip);
    
    const roles = await prisma.roles.findMany(query);

    res.status(200).json({
      status: true,
      data: roles,
      totalPages: ansPagination.totalPages
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    });
  }
}