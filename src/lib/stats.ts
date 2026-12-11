import prisma from "@/lib/prisma";
import type { Anomaly } from "@/types";

export async function getDashboardStats(){
const  [total, activeInvestigations, criticalThreats, contained] = await Promise.all([
  prisma.anomaly.count(),
  prisma.investigation.count({ where: { status: { not: "Closed" }}}),
  prisma.anomaly.count({ where : { threatLevel: "Critical" }}),
  prisma.anomaly.count({ where: { containmentStatus: "Contained "}})
])

return(
  {total, activeInvestigations, criticalThreats, contained}
)
}

