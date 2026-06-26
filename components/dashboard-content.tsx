"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Bot, Briefcase, FileText, TrendingUp, Shield, Activity, Zap, Cpu, Database, Network } from "lucide-react"
import type { DashboardStats } from "@/lib/types"
import Link from "next/link"

type DashboardContentProps = {
  stats: DashboardStats
}

export function DashboardContent({ stats }: DashboardContentProps) {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-1 bg-gradient-to-b from-[#2563EB] to-[#38BDF8] rounded-full" />
          <div>
            <h1 className="text-4xl font-bold tracking-tight cyber-text">COMMAND CENTER</h1>
            <p className="text-[#94A3B8] mt-1">
              AI Workforce Management System v2.0
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Agents"
          value={stats.totalAgents}
          description="Registered AI agents"
          icon={Bot}
          href="/agents"
          gradient="from-[#2563EB] to-[#38BDF8]"
        />
        <StatCard
          title="Active Deployments"
          value={stats.hiredAgents}
          description="Currently employed"
          icon={Cpu}
          href="/agents"
          gradient="from-[#16A34A] to-[#4ADE80]"
        />
        <StatCard
          title="Open Positions"
          value={stats.openJobs}
          description="Accepting applications"
          icon={Briefcase}
          href="/jobs"
          gradient="from-[#D97706] to-[#FBBF24]"
        />
        <StatCard
          title="In Pipeline"
          value={stats.activeApplications}
          description="Applications in review"
          icon={FileText}
          href="/applications"
          gradient="from-[#7C3AED] to-[#A78BFA]"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Performance Panel */}
        <div className="glass-card rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#E2E8F0]">Performance Analytics</h2>
              <p className="text-sm text-[#94A3B8]">Real-time workforce metrics</p>
            </div>
          </div>
          
          <div className="space-y-5">
            <CyberMetricBar
              label="System Performance Index"
              value={stats.avgPerformance}
              color="from-[#2563EB] to-[#38BDF8]"
            />
            <CyberMetricBar
              label="Trust Reliability Score"
              value={stats.avgTrustScore}
              color="from-[#16A34A] to-[#4ADE80]"
            />
            <CyberMetricBar
              label="Compliance Rating"
              value={92}
              color="from-[#7C3AED] to-[#A78BFA]"
            />
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="glass-card rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#2563EB]">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#E2E8F0]">Quick Actions</h2>
              <p className="text-sm text-[#94A3B8]">System operations</p>
            </div>
          </div>
          
          <div className="grid gap-3">
            <CyberActionButton
              href="/agents"
              label="Agent Registry"
              description="View all registered AI agents and their profiles"
              icon={Database}
            />
            <CyberActionButton
              href="/jobs"
              label="Post New Position"
              description="Create a new job opening for AI agents"
              icon={Briefcase}
            />
            <CyberActionButton
              href="/applications"
              label="Review Pipeline"
              description="Process pending agent applications"
              icon={Network}
            />
          </div>
        </div>
      </div>

      {/* System Status Panel */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#4ADE80] to-[#16A34A]">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#E2E8F0]">System Status</h2>
            <p className="text-sm text-[#94A3B8]">Real-time monitoring dashboard</p>
          </div>
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CyberStatusCard
            label="System Health"
            status="Operational"
            variant="success"
          />
          <CyberStatusCard
            label="AI Compliance"
            status="Active Monitor"
            variant="info"
          />
          <CyberStatusCard
            label="Risk Assessment"
            status="Normal"
            variant="success"
          />
          <CyberStatusCard
            label="Hiring Queue"
            status={`${stats.activeApplications} Pending`}
            variant="warning"
          />
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  href,
  gradient,
}: {
  title: string
  value: number
  description: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  gradient: string
}) {
  return (
    <Link href={href}>
      <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:scale-[1.02] cursor-pointer group relative overflow-hidden">
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }} />
        
        <div className="flex items-start justify-between mb-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}
               style={{ boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)' }}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
            <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider">Live</span>
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-3xl font-bold text-[#E2E8F0]">{value}</p>
          <p className="text-sm font-medium text-[#94A3B8]">{title}</p>
          <p className="text-xs text-[#64748B]">{description}</p>
        </div>
        
        {/* Bottom accent line */}
        <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-50 group-hover:opacity-100 transition-opacity`} />
      </div>
    </Link>
  )
}

function CyberMetricBar({
  label,
  value,
  color,
}: {
  label: string
  value: number
  color: string
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#E2E8F0]">{label}</span>
        <span className="text-sm font-bold text-[#38BDF8]">{value}%</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#1E293B]">
        <div 
          className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ 
            width: `${value}%`,
            boxShadow: '0 0 10px rgba(56, 189, 248, 0.5)'
          }}
        />
      </div>
    </div>
  )
}

function CyberActionButton({
  href,
  label,
  description,
  icon: Icon,
}: {
  href: string
  label: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-xl border border-[rgba(56,189,248,0.2)] p-4 transition-all duration-300 hover:bg-[rgba(56,189,248,0.1)] hover:border-[rgba(56,189,248,0.4)] hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] group"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1E293B] border border-[rgba(56,189,248,0.2)] group-hover:border-[rgba(56,189,248,0.4)] transition-colors">
        <Icon className="h-5 w-5 text-[#38BDF8]" />
      </div>
      <div className="flex-1">
        <span className="text-sm font-semibold text-[#E2E8F0] group-hover:text-[#38BDF8] transition-colors">{label}</span>
        <p className="text-xs text-[#64748B]">{description}</p>
      </div>
      <div className="text-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity">
        →
      </div>
    </Link>
  )
}

function CyberStatusCard({
  label,
  status,
  variant,
}: {
  label: string
  status: string
  variant: "success" | "warning" | "danger" | "info"
}) {
  const variantStyles = {
    success: {
      bg: "from-[#16A34A] to-[#4ADE80]",
      glow: "0 0 15px rgba(74, 222, 128, 0.4)",
      text: "#4ADE80"
    },
    warning: {
      bg: "from-[#D97706] to-[#FBBF24]",
      glow: "0 0 15px rgba(251, 191, 36, 0.4)",
      text: "#FBBF24"
    },
    danger: {
      bg: "from-[#DC2626] to-[#F87171]",
      glow: "0 0 15px rgba(248, 113, 113, 0.4)",
      text: "#F87171"
    },
    info: {
      bg: "from-[#2563EB] to-[#38BDF8]",
      glow: "0 0 15px rgba(56, 189, 248, 0.4)",
      text: "#38BDF8"
    }
  }

  const style = variantStyles[variant]

  return (
    <div className="rounded-xl border border-[rgba(56,189,248,0.15)] bg-[rgba(15,23,42,0.5)] p-4 space-y-3">
      <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">{label}</span>
      <div className="flex items-center gap-2">
        <div 
          className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${style.bg}`}
          style={{ boxShadow: style.glow }}
        />
        <span className="text-sm font-semibold" style={{ color: style.text }}>{status}</span>
      </div>
    </div>
  )
}
