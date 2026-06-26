"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Bot, Briefcase, FileText, LayoutDashboard, Cpu, Activity } from "lucide-react"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agents", label: "AI Agents", icon: Bot },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/applications", label: "Applications", icon: FileText },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full glass-card border-b border-[rgba(56,189,248,0.2)]">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] shadow-lg ai-pulse">
              <Cpu className="h-5 w-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] opacity-0 group-hover:opacity-50 blur-md transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-wide cyber-text">AI TALENT AGENCY</span>
              <span className="text-[10px] text-[#94A3B8] tracking-widest uppercase">Enterprise Workforce OS</span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-300",
                    isActive
                      ? "bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-lg"
                      : "text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[rgba(56,189,248,0.1)]"
                  )}
                  style={isActive ? { boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)' } : {}}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 glass-card rounded-full px-4 py-2 text-sm">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#4ADE80]" />
              <span className="text-[#94A3B8]">System</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ADE80]"></span>
              </span>
              <span className="text-[#4ADE80] font-semibold">Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
