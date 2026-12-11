import { Database, FileSearch, ShieldAlert, Lock } from "lucide-react";
import StatCard from "@/components/StatCard";
import { getDashboardStats, getRecentAnomalies } from "@/lib/stats";
import RecentDiscoveries from "@/components/RecentDiscoveries";
import StatusPanel from "@/components/StatusPanel";
import { systemIndicators } from "@/lib/mock-data";

export default async function Home() {
  const stats = await getDashboardStats();
  const recent = await getRecentAnomalies({ limit: 5 });

  return (
    <div className="p-6">
      <h1 className="text-sm uppercase tracking-widest text-muted">Dashboard</h1>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Registered Anomalies"
          value={stats.total}
          icon={Database}
        />
        <StatCard
          label="Active Investigations"
          value={stats.activeInvestigations}
          icon={FileSearch}
          tone="warning"
        />
        <StatCard
          label="Critical Threats"
          value={stats.criticalThreats}
          icon={ShieldAlert}
          tone="danger"
        />
        <StatCard
          label="Contained"
          value={stats.contained}
          icon={Lock}
        />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <RecentDiscoveries items={recent} />
        </div>
        <StatusPanel items={systemIndicators} />
      </div>
    </div>
  );
}