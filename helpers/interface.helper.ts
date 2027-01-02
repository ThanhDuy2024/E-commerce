import type { Request } from "express";

export interface admin extends Request {
  admin?: any
}