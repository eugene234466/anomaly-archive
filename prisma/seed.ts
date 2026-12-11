import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3} from "@prisma/adapter-better-sqlite3";
import { anomalies, investigations } from "../src/lib/mock-data";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined; };

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL});

const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

async function main(){
    await prisma.investigation.deleteMany();
    await prisma.anomaly.deleteMany();
    await prisma.anomaly.createMany({ data: anomalies});
    await prisma.investigation.createMany({ data: investigations});
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect;
        process.exit(1);
    } )