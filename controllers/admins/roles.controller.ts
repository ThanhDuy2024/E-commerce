import { type Request, type Response } from "express";
import { prisma } from "../../configs/db.config.ts";
import { deleted, permissionNames } from "../../helpers/variable.helper.ts";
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

export const PostRoleV1Controller = async (req: Request, res: Response) => {
  try {
    const { roleName, permissions } = req.body;

    const permissionIds: number[] = Array.isArray(permissions)
      ? Array.from(
        new Set(
          permissions
            .map((p) => Number(p?.ID))
            .filter((id) => Number.isInteger(id) && id > 0)
        )
      )
      : [];

    if (Array.isArray(permissions) && permissions.length > 0 && permissionIds.length !== permissions.length) {
      return res.status(400).json({
        status: false,
        msg: "Invalid permission IDs!",
      });
    }

    if (permissionIds.length > 0) {
      const existingPermissions = await prisma.permissions.findMany({
        where: { ID: { in: permissionIds } },
        select: { ID: true },
      });

      const existingIds = new Set(existingPermissions.map((item) => item.ID));
      const missingIds = permissionIds.filter((id) => !existingIds.has(id));

      if (missingIds.length > 0) {
        return res.status(400).json({
          status: false,
          msg: `Permissions not found: ${missingIds.join(", ")}`,
        });
      }
    }

    await prisma.roles.create({
      data: {
        RoleName: roleName,
        Status: "active",
        ...(Array.isArray(permissions) && permissions.length > 0 && {
          permissions: {
            create: permissions.map((p) => ({
              PermissionID: Number(p.ID),
            })),
          },
        }),
      },
    });

    res.status(200).json({
      status: true,
      msg: "Role has created!"
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const GetAllRoleController = async (req: Request, res: Response) => {
  try {
    const query: any = {
      where: {
        NOT: {
          Status: deleted
        }
      },
      orderBy: {
        CreatedAt: "desc"
      },
      take: 10,
      skip: 0
    }

    if (req.query.createdAt) {
      query.orderBy.CreatedAt = String(req.query.createdAt);
    };

    if (String(req.query.search) !== '') {
      query.where.RoleName = {
        contains: String(req.query.search), mode: "insensitive"
      }
    };

    if (String(req.query.status) !== "all") {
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

export const GetRoleController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const roleDetail = await prisma.roles.findUnique({
      where: {
        ID: Number(id),
        NOT: {
          Status: deleted
        }
      },
      include: {
        permissions: {
          include: { permission: true },
        }
      }
    });

    if (!roleDetail) {
      return res.status(404).json({
        status: false,
        msg: "Role not found!"
      })
    }

    res.status(200).json({
      status: true,
      data: roleDetail
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const PutRoleController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const checkRole = await prisma.roles.findUnique({
      where: {
        ID: Number(id),
        NOT: {
          Status: deleted
        }
      }
    });

    if (!checkRole) {
      return res.status(404).json({
        status: false,
        msg: "Role not found!"
      })
    };

    await prisma.$transaction(async (tx) => {
      await tx.roles.update({
        where: {
          ID: Number(id)
        },
        data: {
          RoleName: req.body.RoleName,
          Status: req.body.Status
        }
      });

      await tx.role_Permission.deleteMany({
        where: {
          RoleID: Number(id)
        }
      });

      if (req.body.permissions.length > 0) {
        await tx.role_Permission.createMany({
          data: req.body.permissions.map((permissionId: any) => ({
            RoleID: Number(id),
            PermissionID: permissionId.ID,
          })),
          skipDuplicates: true,
        });
      }
    });

    res.status(200).json({
      status: true,
      msg: "Role has updated!"
    })
  } catch (error) {
    console.log(error);
    res.status(404).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const DeleteRoleController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const role = await prisma.roles.findUnique({
      where: {
        ID: Number(id),
        Status: "deleted"
      }
    });

    if (role) {
      return res.status(404).json({
        status: false,
        msg: "Role not found!"
      })
    };

    await prisma.$transaction(async (tx) => {
      await tx.roles.update({
        data: {
          Status: "deleted"
        },
        where: {
          ID: Number(id)
        }
      })
    });

    res.status(200).json({
      status: true,
      msg: "Role has been deleted!"
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}