import { type Request, type Response } from "express";

export const GetAdminAccountController =  (req: Request, res: Response) => {
  try {
    res.send('This is new project ok man!');
  } catch (error) {
    console.log(error);
    res.status(400).json({
      status: false,
      msg: "Server Error!"
    })
  }
};