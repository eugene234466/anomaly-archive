import { Database, FileSearch, ShieldAlert, Lock } from "lucide-react"
import StatCard  from "@/components/StatCard";
import { getDashboardStats } from "@/lib/stats";



export default function Home(){
  const stats = getDashboardStats();
  
  return(
    <main className="min-h-screen p-8">
      <h1 className="text-sm uppercase tracking-widest text-muted">
        The Anomaly Archive
      </h1>
      <div className="mt-6 rounded border border-charcoal-800 bg-charcoal-900 p-4">
        <p className="text-alert-amber">
          STATUS: OPERATIONAL
        </p>
      </div>
    </main> 
  )
}
