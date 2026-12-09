import type { Anomaly } from "@/types";
import Badge, { threatStyles, statusStyles } from "@/components/Badge"

export default function RecentDiscoveries({ items }: {items: Anomaly[] }){
    return(
        <section className="mt-8">
            <h2 className="text-sm uppercase tracking-widest text-muted">Recent Discoveries</h2>

            <div className="mt-4 overflow-x-auto rounded border border-charcoal-800 bg-charcoal-900">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b"></tr>
                    </thead>
                </table>
            </div>
        </section>
    )
}