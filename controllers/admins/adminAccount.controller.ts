import { type Request, type Response } from "express";
import { prisma } from "../../configs/db.config.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { admin } from "../../helpers/interface.helper.ts";

export const AdminAccountRegisterController = async (req: Request, res: Response) => {
  try {
    const checkEmail = await prisma.admins.findUnique({
      where: {
        Email: req.body.Email
      }
    });

    if (checkEmail) {
      return res.status(400).json({
        status: false,
        msg: "Email has existed!"
      })
    };

    const checkAdminName = await prisma.admins.findUnique({
      where: {
        Email: req.body.AdminName
      }
    });

    if (checkAdminName) {
      return res.status(400).json({
        status: false,
        msg: "Admin Name has existed!"
      })
    };

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(req.body.Password, salt);

    await prisma.admins.create({
      data: {
        AdminName: String(req.body.AdminName),
        Fname: String(req.body.Fname),
        Lname: String(req.body.Lname),
        Email: String(req.body.Email),
        Password: hash,
        RoleId: req.body.RoleId,
        Status: String(req.body.Status)
      }
    });

    res.status(200).json({
      status: true,
      msg: "Admin account has registered!"
    })
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
};

export const AdminAccountLoginController = async (req: Request, res: Response) => {
  try {
    const { AdminName, Password } = req.body;

    const checkAdminName = await prisma.admins.findUnique({
      where: {
        AdminName: String(AdminName)
      }
    });

    if (!checkAdminName) {
      return res.status(404).json({
        status: false,
        msg: "Admin name or password wrong!"
      })
    };

    const checkPassword = bcrypt.compareSync(String(Password), checkAdminName.Password);

    if (!checkPassword) {
      return res.status(404).json({
        status: false,
        msg: "Admin name or password wrong!"
      })
    };

    const token = jwt.sign({
      ID: checkAdminName.ID,
      Status: checkAdminName.Status
    }, String(process.env.JWT_PRIVATE), { expiresIn: '1d' });

    res.status(200).json({
      status: true,
      msg: "Login completed!",
      token: token
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server error!"
    })
  }
}

export const GetAdminAccountController = (req: admin, res: Response) => {
  try {
    res.status(200).json({
      status: true,
      msg: "Admin account infor is here!"
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server Error!"
    })
  }
};