import { SystemIndicator, IndicatorState } from "@/types";

const dotStyles: Record<IndicatorState, string> = {
    nominal: "bg-muted",
    warning: "bg-alert-amber animate-pulse",
    critical: "bg-alert-red animate-pulse"
}

const valueStyles: Record<IndicatorState, string> = {
    nominal: "test-ink",
    warning: "text-alert-amber",
    critical: "text-alert-red"
}

export default function StatusPanel({ items }: {items : SystemIndicator[] }){
    return(
        <section>
            <h2 className="text-sm uppercase tracking-widest text-muted">System Status</h2>

            <ul className="mt-4 divide-y divide-charcoal-800 rounded border border-charcoal-800 bg-charcoal-900">
                {items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                        <div className="flex items-center gap-3">
                            <span className={"h-2 w-2 rounded-full " + dotStyles[item.state]}></span>
                            <span className="text-muted">{item.label}</span>
                        </div>

                        <span className={"font-mono text-xs " + valueStyles[item.state]}>
                            {item.value}
                        </span>
                        
                    </li>
                ))}
            </ul>
        </section>
    );
}