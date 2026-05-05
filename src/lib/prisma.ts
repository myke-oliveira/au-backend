import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";

console.log("Lendo String de Conexão do Banco de Dados...");
const connectionString = `${process.env.DATABASE_URL}`;

console.log("Criando Adapter PrismaPg...");
const adapter = new PrismaPg({ connectionString });
console.log("Adapter PrismaPg criado com sucesso!");
const prisma = new PrismaClient({ adapter });

export { prisma };
