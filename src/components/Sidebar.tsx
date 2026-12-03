'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderArchive, ShieldAlert, Search, FileSearch, Lock } from 'lucide-react';

const navItems = [
  {
    label: "Dashboard",
    href: "/",
    icon: LayoutDashboard
  },
  {
    label: "Anomaly Registry",
    href: "/anomalies",
    icon: FolderArchive
  },
  {
    label: "Classification",
    href: "/classification",
    icon: ShieldAlert
  },
  {
    label: "Investigations",
    href: "/investigations",
    icon: FileSearch
  },
  {
    label: "Evidence Vault",
    href: "/evidence",
    icon: Lock
  },
  {
    label: "Search",
    href: "/search",
    icon: Search
  }
];

export default function Sidebar({ open, onClose }: { open: boolean, onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {open && (
        <div onClick={onClose} className='fixed inset-0 z-30 bg-black/60 mdd:hidden' />
      )}
      <aside
        className={
          "fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-charcoal-800 bg-navy-800 transition-transform duration-200 md:static md:translate-x-0 "
          + (open ? "translate-x-0" : "-translate-x-full")
        }
      >
        <div className="border-b border-charcoal-800 p-5">
          <p className="text-x5 uppercase tracking-widest text-alert-red">Classified</p>
          <h1 className="text-lg font-semibold">The Anomaly Archive</h1>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={"flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors"
                  + (isActive ? " bg-charcoal-900 text-alert-amber" : " text-muted hover: bg-charcoal-900 hover:text-ink")}>
                <Icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-charcoal-800 p-4 text-xs text-muted">
          Clearance Level: <span className="text-alert-amber">LEVEL 4</span>
        </div>
      </aside>
    </>
  )
}


