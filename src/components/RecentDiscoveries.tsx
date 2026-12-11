import type { Anomaly } from "@/types";
import Badge, { threatStyles, statusStyles } from "@/components/Badge"

export default function RecentDiscoveries({ items }: {items: Anomaly[] }){
    return(
        <section className="mt-8">
            <h2 className="text-sm uppercase tracking-widest text-muted">Recent Discoveries</h2>

            <div className="mt-4 overflow-x-auto rounded border border-charcoal-800 bg-charcoal-900">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-charcoal-800 text-xs uppercase tracking-widest text-muted">
                            <th className="px-4 py-3 font-normal">ID</th>
                            <th className="px-4 py-3 font-normal">Title</th>
                            <th className="px-4 py-3 font-normal">Threat</th>
                            <th className="px-4 py-3 font-normal">Status</th>
                            <th className="px-4 py-3 font-normal">Discovered</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((anomaly) => (
                            <tr key={anomaly.id} className="border-b border-charcoal-800 last:border-0 hover:bg-navy-800">
                                <td className="px-4 font-mono text-alert-amber">{anomaly.id}</td>
                                <td className="px-4 py-3">{anomaly.title}</td>
                                <td className="px-4 py-3">
                                    <Badge label={anomaly.threatLevel} className={threatStyles[anomaly.threatLevel]} />
                                </td>
                                <td className="px-4 py-3">
                                    <Badge label={anomaly.containmentStatus} className={statusStyles[anomaly.containmentStatus]} />
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 font-mono text-muted">{anomaly.discoveredAt}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}