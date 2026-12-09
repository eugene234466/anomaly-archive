import { anomalies, investigations } from "@/lib/mock-data";
import type { Anomaly } from "@/types";

export function getDashboardStats() {
  return {
    total: anomalies.length,
    activeInvestigations: investigations.filter((i) => i.status !== "Closed").length,
    criticalThreats: anomalies.filter((a) => a.threatLevel === "Critical").length,
    contained: anomalies.filter((a) => a.containmentStatus === "Contained").length,
  };
}

export function getRecentAnomalies(limit: number =5): Anomaly[]{
  const copy = [...anomalies];
  copy.sort((a,b) => b.discoveredAt.localeCompare(a.discoveredAt));
  return(
    copy.slice(0, limit)
  );  
}