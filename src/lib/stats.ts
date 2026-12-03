import { anomalies, investigations } from "@/lib/mock-data";

export function getDashboardStats() {
  return {
    total: anomalies.length,
    activeInvestigations: investigations.filter((i) => i.status !== "Closed").length,
    criticalThreats: anomalies.filter((a) => a.threatLevel === "Critical").length,
    contained: anomalies.filter((a) => a.containmentStatus === "Contained").length,
  };
}