import { type Request, type Response } from "express";
import { prisma } from "../../configs/db.config.ts";
import { deleted } from "../../helpers/variable.helper.ts";

export const GetAllPermissionController = async (req: Request, res: Response) => {
  try {
    const permissions = await prisma.permissions.findMany({
      where: {}
    });
    res.status(200).json({
      status: true,
      data: permissions
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const PostPermissionController = async (req: Request, res: Response) => {
  try {
    await prisma.permissions.create({
      data: {
        PermissionName: req.body.PermissionName,
        Status: req.body.Status
      }
    });

    res.status(200).json({
      status: true,
      msg: "Permission has created"
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const GetPermissionController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const permission = await prisma.permissions.findUnique({
      where: {
        ID: Number(id),
        NOT: {
          Status: deleted
        }
      }
    });

    if(!permission) {
      return res.status(200).json({
        status: false,
        msg: "Permission not found!"
      })
    };

    res.status(200).json({
      status: true,
      data: permission
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const PutPermissionController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { PermissionName } = req.body;

    const permission = await prisma.permissions.findUnique({
      where: {
        ID: Number(id)
      }
    });

    if(!permission) {
      return res.status(404).json({
        status: false,
        msg: "Permission not found!"
      })
    }
 
    await prisma.permissions.update({
      where: {
        ID: Number(id)
      },
      data: {
        PermissionName: PermissionName
      }
    });
    res.status(200).json({
      status: true,
      msg: "Permission has updated!"
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}