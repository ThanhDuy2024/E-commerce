import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { admin } from "../helpers/interface.helper.ts";

export const adminMiddleware = (req: admin, res: Response, next: NextFunction) => {
  try {
    const token = req.header("adminToken"); 

    if (!token) {
      return res.status(401).json({
        status: false,
        msg: "Token is missing!"
      })
    };

    const decoded = jwt.verify(String(token), String(process.env.JWT_PRIVATE)) as JwtPayload;

    req.admin = {
      ID: decoded.ID,
    };

    console.log(req.admin);
    next();
  } catch (error) {
    console.log(error);
    res.status(401).json({
      status: false,
      msg: "Token is missing!"
    })
  }
}