import type { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import type { Anomaly } from "@/types";

export type AnomalyFilters = {q?: string, threat?: string, status?: string};

export async function getAnomalies(filters: AnomalyFilters): Promise<Anomaly[]>{
    const where: Prisma.AnomalyWhereInput = {};

    if(filters.q){
        where.OR = [
            { id: { contains: filters.q } },
            { title: { contains: filters.q }},
            { description: { contains: filters.q}}            
        ]
    }

    if(filters.threat){
        where.threatLevel = filters.threat;
    }

    if(filters.status){
        where.containmentStatus = filters.status;
    }

    const rows = await prisma.anomaly.findMany({
        where: where,
        orderBy: {id: "asc"}
    })

    return(rows as Anomaly[]);
}