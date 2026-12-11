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
                </table>
            </div>
        </section>
    )
}