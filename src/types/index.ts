export type ThreatLevel = "Low" | "Moderate" | "High" | "Critical";
export type ContainmentStatus = "Contained" | "Breached" | "Under Observation" | "Unknown";
export type SecurityClass = " Restricted" | "Confidential" | "Secret" | "Top Secret";
export type InvestigationStatus = "Open" | "In Progress" | "Closed";

export interface Anomaly{
    id: string;
    title: string;
    description: string;
    category: string;
    threatLevel: ThreatLevel;
    containmentStatus: ContainmentStatus;
    securityClass: SecurityClass;
    discoveredAt: string;
}

export interface Investigation{
    id: string;
    anomalyId: string;
    title: string;
    status: InvestigationStatus;
}

