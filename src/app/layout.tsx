import type { Metadata } from "next"; 
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata ={
  title: "The Anomaly Archive",
  description: "Classified anomaly database"
}

export default function RootLayout({ children }: {children: React.ReactNode}){
  return(
    <html lang='en'>
      <body className = {`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className ="flex min-h-screen">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar />
            <main className="flex-1">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}