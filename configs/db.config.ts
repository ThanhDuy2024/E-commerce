import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });

export const connectDB = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("Ket noi database thanh cong!");
  } catch (error) {
    console.log(error);
    console.log("Loi ket noi database!");
  }
};
