import Link from "next/link";
import Badge, { threatStyles, statusStyles } from "@/components/Badge";
import { getAnomalies } from "@/lib/anomalies";
import { THREAT_LEVELS, CONTAINMENT_STATUSES } from "@/lib/constants";

type Props = {
  searchParams: Promise<{ q?: string; threat?: string; status?: string }>;
};

const fieldClass =
  "rounded border border-charcoal-800 bg-charcoal-900 px-3 py-2 text-sm text-ink outline-none";

export default async function AnomalyRegistry({ searchParams }: Props) {
  const params = await searchParams;

  // The URL is user input, so only accept values we recognize
  const q = (params.q ?? "").trim();
  const threat = THREAT_LEVELS.find((t) => t === params.threat) ?? "";
  const status = CONTAINMENT_STATUSES.find((s) => s === params.status) ?? "";

  const anomalies = await getAnomalies({ q, threat, status });

  return (
    <div className="p-6">
      <h1 className="text-sm uppercase tracking-widest text-muted">
        Anomaly Registry
      </h1>

      <form method="get" className="mt-4 flex flex-wrap items-end gap-3">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search ID, title, description"
          className={fieldClass + " w-full placeholder:text-muted sm:w-72"}
        />

        <select name="threat" defaultValue={threat} className={fieldClass}>
          <option value="">All threat levels</option>
          {THREAT_LEVELS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select name="status" defaultValue={status} className={fieldClass}>
          <option value="">All statuses</option>
          {CONTAINMENT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="rounded border border-alert-amber/40 px-4 py-2 text-sm text-alert-amber hover:bg-charcoal-900"
        >
          Apply
        </button>

        <Link
          href="/anomalies"
          className="px-2 py-2 text-sm text-muted hover:text-ink"
        >
          Reset
        </Link>
      </form>

      <p className="mt-4 text-xs text-muted">
        {anomalies.length} record(s) found
      </p>

      <div className="mt-2 overflow-x-auto rounded border border-charcoal-800 bg-charcoal-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-charcoal-800 text-xs uppercase tracking-widest text-muted">
              <th className="px-4 py-3 font-normal">ID</th>
              <th className="px-4 py-3 font-normal">Title</th>
              <th className="px-4 py-3 font-normal">Category</th>
              <th className="px-4 py-3 font-normal">Threat</th>
              <th className="px-4 py-3 font-normal">Status</th>
              <th className="px-4 py-3 font-normal">Class</th>
              <th className="px-4 py-3 font-normal">Discovered</th>
            </tr>
          </thead>
          <tbody>
            {anomalies.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted">
                  No records match your search.
                </td>
              </tr>
            )}

            {anomalies.map((a) => (
              <tr
                key={a.id}
                className="border-b border-charcoal-800 last:border-0 hover:bg-navy-800"
              >
                <td className="px-4 py-3 font-mono">
                  <Link
                    href={"/anomalies/" + a.id}
                    className="text-alert-amber hover:underline"
                  >
                    {a.id}
                  </Link>
                </td>
                <td className="px-4 py-3">{a.title}</td>
                <td className="px-4 py-3 text-muted">{a.category}</td>
                <td className="px-4 py-3">
                  <Badge
                    label={a.threatLevel}
                    className={threatStyles[a.threatLevel]}
                  />
                </td>
                <td className="px-4 py-3">
                  <Badge
                    label={a.containmentStatus}
                    className={statusStyles[a.containmentStatus]}
                  />
                </td>
                <td className="px-4 py-3 text-muted">{a.securityClass}</td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-muted">
                  {a.discoveredAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}