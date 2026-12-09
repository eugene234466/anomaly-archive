import type { ThreatLevel, ContainmentStatus } from "@/types";

const threatStyles: Record<ThreatLevel, string> = {
    Low: "border-charcoal-800 text-muted",
    Moderate: "border-alert-amber/40 text-alert-amber",
    High: "border-alert-amber text-alert-amber bg-alert-amber/10",
    Critical: "border-alert-red text-alert-red bg-alert-red/40"
}

const statusStyles: Record<ContainmentStatus, string> = {
    "Contained" : "border-charcoal-800 text-ink",
    "Under Observation" : "border-alert-amber/40 text-alert-amber",
    "Breached" : "border-alert-red text-alert-red bg-alert-red/10",
    "Unknown": "border-charcoal-800 text-muted"
}

export default function Badge({ label, className }: { label: string, className: string}){
    return(
        <span className={"inline-block rounded border px-2 py-0.4 text-x5 uppercase tracking-wider " + className}>
            {label}
        </span>
    );
}

export { threatStyles, statusStyles };