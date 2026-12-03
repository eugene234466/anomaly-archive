import type { LucideIcon } from "lucide-react";
type Tone = "default" | "danger" | "warning";

const toneStyles = {
    default: { value: "text-ink", border: "border-charcoal-800"},
    danger: {value: "text-alert-red", border: "border-alert-red/40"},
    warning: { value: "text-alert-amber", border: "border-alert-amber/40"}
}


export default function StatCard({label: value, icon: Icon, tone = "default"}:{label: string, value: number, tone?: Tone}){
    const styles = toneStyles[tone];

    return(
        <div className={"rounded border bg-charcoal-900 p-4 " + styles.border}>
            <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-muted">{label}</p>
                <Icon size={16} className="text-muted"/>
            </div>
            <p className={"mt-3 font-mono text-3x1 font-semibold" + styles.value}>{value}</p>
        </div>
    )
}
