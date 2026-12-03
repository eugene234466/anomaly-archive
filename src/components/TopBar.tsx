"use client";

import {  useState, useEffect } from "react";
import { Search, ShieldCheck, Menu} from "lucide-react";

export default function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
   const [time, setTime] = useState<string | null>(null)

   useEffect(() => {
        function tick(){
            const now = new Date();
            setTime(now.toISOString().slice(11,19));
        }
        tick();
        const timerId = setInterval(tick, 1000);
        return () => clearInterval(timerId);
   }, [])

   return(
        <header className="flex h-14 items-center justify-between gap-4 border-b border-charcoal-800 bg-navy-800 px-4">
            <button onClick={onMenuClick} aria-label="Open Navigation Menu" className="rounded p-1.5 text-muted hover:bg-charcoal-900 hover:text-ink md:hidden">
                <Menu size={20} />
            </button>
            <div className="flex w-full max-w-md items-center gap-2 rounded border border-charcoal-800 bg-charcoal-900 px-3 py-1.5">
                <Search size={16} className="text-muted" />
                <input 
                    type="text"
                    placeholder="Search anomaly records"
                    className="w-full bg-transparent text-sm text-ink placeholder:text-muted outline-none"    
                />
            </div>

            <div className="flex items-center gap-4 text-xs">

                <div className="hidden items-center gap-2 sm:flex">
                    <span className="h-2 w-2 animated-pulse rounded-full bg-alert amber"></span>
                    <span className="uppercase tracking-widest text-muted">Archive Online</span>
                </div>

                <div className="hidden items-center gap-1 text-muted sm:flex">
                    <ShieldCheck size={14} />
                    <span>Secure</span>
                </div>

                <span className="font-mono text-ink">
                    {time ?? "--:--:--"} UTC
                </span>

            </div>
        </header>
   );


}