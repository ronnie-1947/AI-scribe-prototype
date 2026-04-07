import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
  return new PrismaClient()
}

declare const globalThis: {
  prisma: ReturnType<typeof prismaClientSingleton>
} & typeof global

let db: PrismaClient = globalThis.prisma ?? prismaClientSingleton()

export { db }

if(process.env.NODE_ENV !== 'production') globalThis.prisma = db