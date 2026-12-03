"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/TopBar";

export default function AppShell({ children }: { children: React.ReactNode}){
    const [menuOpen, setMenuOpen] = useState(false);
    return(
        <div className="flex min-h-screen">
            <Sidebar menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />
            
            <div className="flex min-w-0 flex-1 flex-col">
                <Topbar onMenuClick={() => setMenuOpen(true)} />
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
} 