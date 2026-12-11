import type { Anomaly, Investigation, SystemIndicator } from "@/types";

export const anomalies: Anomaly[] = [
    {
        id: "AN-001",
        title: "The Midnight Staircase",
        description: "A staircase that gains one step every midnight",
        category: "Spatial",
        threatLevel: "Moderate",
        containmentStatus: "Under Observation",
        securityClass: "Confidential",
        discoveredAt: "1987-03-14"
    },

    {
        id: "AN-002",
        title: "The Whispering Walls",
        description: "Walls that whisper secrets of the past",
        category: "Temporal",
        threatLevel: "Low",
        containmentStatus: "Contained",
        securityClass: " Restricted",
        discoveredAt: "1995-11-20"
    },

    {
        id: "AN-003",
        title: "The Vanishing Point",
        description: "A location where objects disappear without a trace",
        category: "Spatial",
        threatLevel: "High",
        containmentStatus: "Under Observation",
        securityClass: "Secret",
        discoveredAt: "2001-07-04"
    },

    {
        id: "AN-004",
        title: "Future Echo",
        description: "A radio transmitting tomorrow's news",
        category: "Informational",
        threatLevel: "Critical",
        containmentStatus: "Contained",
        securityClass: "Top Secret",
        discoveredAt: "1860-06-04"
    },

    {
        id: "AN-005",
        title: "GhostBaby",
        description: "person in photographs before their birth, captures whole growth",
        category: "Temporal",
        threatLevel: "Critical",
        containmentStatus: "Breached",
        securityClass: "Top Secret",
        discoveredAt: "1456-12-20"
    }
]

export const investigations: Investigation[] = [
    {
        id: "INV-001",
        anomalyId: "AN-001",
        title: "The Mysterious Staircase Disappearance",
        status: "In Progress"
    },

    {
        id: "INV-002",
        anomalyId: "AN-002",
        title: "Voices of Suicide",
        status: "Open"
    },
    
    {
        id: "INV-003",
        anomalyId: "AN-003",
        title: "The Darlington Family Disappearance",
        status: "Closed"
    },

    {
        id: "INV_004",
        anomalyId: "AN-004",
        title: "Weird terrorist attacks",
        status: "Open"
    }
]

export const systemIndicators: SystemIndicator[] = [
    { id: "archive", label: "Archive Status", value: "OPERATIONAL", state: "nominal" },
    { id: "grid", label: "Containment Grid", value: "ONLINE", state: "nominal" },
    { id: "encryption", label: "Encryption", value: "AES-256", state: "nominal" },
    { id: "intrusion", label: "Intrusion Detective", value: "1 ALERT", state: "warning" },
    { id: "breach", label: "Breach Protocol", value: "STANDBY", state: "nominal" },
    { id: "audit", label: "Last Audit", value: "OVERDUE", state: "critical" }

]
