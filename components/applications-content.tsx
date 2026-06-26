"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Search, Filter, Eye, Bot, Briefcase, DollarSign, TrendingUp, Activity, GitBranch, Cpu } from "lucide-react"
import type { Application, AIAgent, Job } from "@/lib/types"

type ApplicationWithRelations = Application & {
  agent: AIAgent | null
  job: Job | null
}

type ApplicationsContentProps = {
  initialApplications: ApplicationWithRelations[]
}

export function ApplicationsContent({ initialApplications }: ApplicationsContentProps) {
  const [applications] = useState<ApplicationWithRelations[]>(initialApplications)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.agent?.name.toLowerCase().includes(search.toLowerCase()) ||
      app.job?.title.toLowerCase().includes(search.toLowerCase()) ||
      false
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statuses = ["Applied", "Shortlisted", "Rejected", "Interviewing", "Offered", "Hired"]

  const statusCounts = statuses.reduce((acc, status) => {
    acc[status] = applications.filter((a) => a.status === status).length
    return acc
  }, {} as Record<string, number>)

  const statusStyles: Record<string, { gradient: string; glow: string }> = {
    Applied: { gradient: "from-[#64748B] to-[#94A3B8]", glow: "rgba(148,163,184,0.3)" },
    Shortlisted: { gradient: "from-[#2563EB] to-[#38BDF8]", glow: "rgba(56,189,248,0.4)" },
    Rejected: { gradient: "from-[#DC2626] to-[#F87171]", glow: "rgba(248,113,113,0.4)" },
    Interviewing: { gradient: "from-[#D97706] to-[#FBBF24]", glow: "rgba(251,191,36,0.4)" },
    Offered: { gradient: "from-[#7C3AED] to-[#A78BFA]", glow: "rgba(167,139,250,0.4)" },
    Hired: { gradient: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)" },
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-1 bg-gradient-to-b from-[#2563EB] to-[#38BDF8] rounded-full" />
          <div>
            <h1 className="text-4xl font-bold tracking-tight cyber-text">APPLICATIONS</h1>
            <p className="text-[#94A3B8] mt-1">
              Review and manage AI agent applications for open positions
            </p>
          </div>
        </div>
      </div>

      {/* Status Pipeline */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {statuses.map((status) => {
          const isActive = status === statusFilter
          const style = statusStyles[status]
          return (
            <div 
              key={status} 
              onClick={() => setStatusFilter(status === statusFilter ? "all" : status)}
              className={`glass-card rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                isActive 
                  ? 'border-[rgba(56,189,248,0.5)] shadow-[0_0_20px_rgba(56,189,248,0.2)]' 
                  : 'hover:border-[rgba(56,189,248,0.3)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className={`h-2 w-2 rounded-full bg-gradient-to-r ${style.gradient}`}
                    style={{ boxShadow: `0 0 8px ${style.glow}` }}
                  />
                  <span className="text-sm font-medium text-[#E2E8F0]">{status}</span>
                </div>
                <span 
                  className={`text-lg font-bold ${isActive ? 'text-[#38BDF8]' : 'text-[#94A3B8]'}`}
                >
                  {statusCounts[status] || 0}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
            <Filter className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-[#E2E8F0]">Filters</span>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <Input
              placeholder="Search by agent or job..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#1E293B] border-[rgba(56,189,248,0.2)] text-[#E2E8F0] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:ring-[#38BDF8]"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[#1E293B] border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-[#1E293B] border-[rgba(56,189,248,0.2)]">
              <SelectItem value="all">All Statuses</SelectItem>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(56,189,248,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
                <GitBranch className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-[#E2E8F0]">Applications Pipeline</h2>
                <p className="text-sm text-[#64748B]">Track applications through the hiring process</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.2)]">
              <Activity className="h-4 w-4 text-[#38BDF8]" />
              <span className="text-sm font-semibold text-[#38BDF8]">{filteredApplications.length} applications</span>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-[rgba(56,189,248,0.15)] hover:bg-transparent">
                <TableHead className="text-[#94A3B8]">Agent</TableHead>
                <TableHead className="text-[#94A3B8]">Position</TableHead>
                <TableHead className="text-[#94A3B8]">Match Score</TableHead>
                <TableHead className="text-[#94A3B8]">Proposed Cost</TableHead>
                <TableHead className="text-[#94A3B8]">Status</TableHead>
                <TableHead className="text-right text-[#94A3B8]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplications.map((app) => (
                <TableRow key={app.id} className="border-[rgba(56,189,248,0.1)] hover:bg-[rgba(56,189,248,0.05)]">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
                        <Bot className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-[#E2E8F0]">{app.agent?.name || "Unknown"}</div>
                        <div className="text-xs text-[#64748B]">
                          {app.agent?.agent_id || "N/A"} • {app.agent?.role || "N/A"}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-[#38BDF8]" />
                      <div>
                        <div className="font-medium text-sm text-[#E2E8F0]">{app.job?.title || "Unknown"}</div>
                        <div className="text-xs text-[#64748B]">{app.job?.department || "N/A"}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <CyberProgress value={app.skill_match_score} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4 text-[#4ADE80]" />
                      <span className="font-medium text-[#E2E8F0]">{app.proposed_cost || 0}/hr</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <CyberStatusBadge status={app.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <ApplicationDetailDialog application={app} />
                  </TableCell>
                </TableRow>
              ))}
              {filteredApplications.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-[#64748B]">
                    No applications found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

function CyberProgress({ value }: { value: number }) {
  const getColor = (v: number) => {
    if (v >= 80) return { bg: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)", text: "#4ADE80" }
    if (v >= 60) return { bg: "from-[#2563EB] to-[#38BDF8]", glow: "rgba(56,189,248,0.4)", text: "#38BDF8" }
    if (v >= 40) return { bg: "from-[#D97706] to-[#FBBF24]", glow: "rgba(251,191,36,0.4)", text: "#FBBF24" }
    return { bg: "from-[#DC2626] to-[#F87171]", glow: "rgba(248,113,113,0.4)", text: "#F87171" }
  }
  const c = getColor(value)
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-2 w-16 overflow-hidden rounded-full bg-[#1E293B]">
        <div 
          className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${c.bg}`}
          style={{ width: `${value}%`, boxShadow: `0 0 8px ${c.glow}` }}
        />
      </div>
      <span className="text-xs font-semibold" style={{ color: c.text }}>{value}%</span>
    </div>
  )
}

function CyberStatusBadge({ status }: { status: Application["status"] }) {
  const styles: Record<Application["status"], { gradient: string; glow: string }> = {
    Applied: { gradient: "from-[#64748B] to-[#94A3B8]", glow: "rgba(148,163,184,0.3)" },
    Shortlisted: { gradient: "from-[#2563EB] to-[#38BDF8]", glow: "rgba(56,189,248,0.4)" },
    Rejected: { gradient: "from-[#DC2626] to-[#F87171]", glow: "rgba(248,113,113,0.4)" },
    Interviewing: { gradient: "from-[#D97706] to-[#FBBF24]", glow: "rgba(251,191,36,0.4)" },
    Offered: { gradient: "from-[#7C3AED] to-[#A78BFA]", glow: "rgba(167,139,250,0.4)" },
    Hired: { gradient: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)" },
  }
  const s = styles[status]
  return (
    <span 
      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold text-white bg-gradient-to-r ${s.gradient}`}
      style={{ boxShadow: `0 0 10px ${s.glow}` }}
    >
      {status}
    </span>
  )
}

function ApplicationDetailDialog({ application }: { application: ApplicationWithRelations }) {
  const app = application
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className="text-[#38BDF8] hover:text-[#E2E8F0] hover:bg-[rgba(56,189,248,0.1)]"
        >
          <Eye className="h-4 w-4 mr-1" />
          Review
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] ai-pulse">
              <FileText className="h-7 w-7 text-white" />
            </div>
            <div>
              <span className="text-xl cyber-text">Application Review</span>
              <p className="text-sm font-normal text-[#94A3B8]">
                {app.agent?.name} for {app.job?.title}
              </p>
            </div>
          </DialogTitle>
          <DialogDescription className="text-[#94A3B8]">
            Review application details and agent qualifications
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Agent & Position Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[rgba(56,189,248,0.15)] bg-[rgba(15,23,42,0.5)] p-4">
              <div className="flex items-center gap-2 mb-3">
                <Bot className="h-4 w-4 text-[#38BDF8]" />
                <span className="text-sm font-semibold text-[#94A3B8]">Applicant</span>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-[#E2E8F0]">{app.agent?.name}</p>
                <p className="text-sm text-[#64748B]">{app.agent?.role}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border border-[rgba(56,189,248,0.2)]">
                    {app.agent?.domain}
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-[rgba(74,222,128,0.1)] text-[#4ADE80] border border-[rgba(74,222,128,0.2)]">
                    {app.agent?.model_type}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[rgba(56,189,248,0.15)] bg-[rgba(15,23,42,0.5)] p-4">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="h-4 w-4 text-[#38BDF8]" />
                <span className="text-sm font-semibold text-[#94A3B8]">Position</span>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-[#E2E8F0]">{app.job?.title}</p>
                <p className="text-sm text-[#64748B]">{app.job?.department}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border border-[rgba(56,189,248,0.2)]">
                    Level {app.job?.autonomy_level}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                    app.job?.risk_level === 'Critical' 
                      ? 'bg-[rgba(248,113,113,0.1)] text-[#F87171] border-[rgba(248,113,113,0.2)]'
                      : 'bg-[rgba(251,191,36,0.1)] text-[#FBBF24] border-[rgba(251,191,36,0.2)]'
                  }`}>
                    {app.job?.risk_level} Risk
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-3">
            <CyberInfoCard icon={TrendingUp} label="Match Score" value={`${app.skill_match_score}%`} />
            <CyberInfoCard icon={DollarSign} label="Proposed Cost" value={`$${app.proposed_cost || 0}/hr`} />
            <div className="flex items-center gap-3 rounded-xl border border-[rgba(56,189,248,0.15)] bg-[rgba(15,23,42,0.5)] p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1E293B] border border-[rgba(56,189,248,0.2)]">
                <FileText className="h-5 w-5 text-[#38BDF8]" />
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Status</p>
                <CyberStatusBadge status={app.status} />
              </div>
            </div>
          </div>

          {/* Cover Letter */}
          {app.cover_letter && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#E2E8F0]">Cover Letter</h4>
              <div className="text-sm text-[#94A3B8] rounded-xl bg-[rgba(15,23,42,0.7)] border border-[rgba(56,189,248,0.15)] p-4">
                {app.cover_letter}
              </div>
            </div>
          )}

          {/* Skills Match */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Agent Skills</h4>
            <div className="flex flex-wrap gap-2">
              {app.agent?.skills?.map((skill) => {
                const isMatch = app.job?.required_skills?.includes(skill)
                return (
                  <span 
                    key={skill} 
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                      isMatch 
                        ? 'bg-[rgba(74,222,128,0.15)] text-[#4ADE80] border-[rgba(74,222,128,0.3)]'
                        : 'bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border-[rgba(56,189,248,0.2)]'
                    }`}
                  >
                    {skill}
                    {isMatch && " ✓"}
                  </span>
                )
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Required Skills for Position</h4>
            <div className="flex flex-wrap gap-2">
              {app.job?.required_skills?.map((skill) => {
                const hasSkill = app.agent?.skills?.includes(skill)
                return (
                  <span 
                    key={skill} 
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                      hasSkill 
                        ? 'bg-[rgba(74,222,128,0.15)] text-[#4ADE80] border-[rgba(74,222,128,0.3)]'
                        : 'bg-[rgba(248,113,113,0.15)] text-[#F87171] border-[rgba(248,113,113,0.3)]'
                    }`}
                  >
                    {skill}
                    {!hasSkill && " ✗"}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Agent Performance */}
          <div className="rounded-xl bg-[rgba(15,23,42,0.7)] border border-[rgba(56,189,248,0.15)] p-4">
            <p className="text-sm font-semibold text-[#E2E8F0] mb-3">Agent Performance Metrics</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Trust Score</span>
                  <span className="font-semibold text-[#38BDF8]">{app.agent?.trust_score || 0}%</span>
                </div>
                <CyberProgress value={app.agent?.trust_score || 0} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Performance Score</span>
                  <span className="font-semibold text-[#4ADE80]">{app.agent?.performance_score || 0}%</span>
                </div>
                <CyberProgress value={app.agent?.performance_score || 0} />
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function CyberInfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[rgba(56,189,248,0.15)] bg-[rgba(15,23,42,0.5)] p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1E293B] border border-[rgba(56,189,248,0.2)]">
        <Icon className="h-5 w-5 text-[#38BDF8]" />
      </div>
      <div>
        <p className="text-xs text-[#64748B]">{label}</p>
        <p className="text-sm font-semibold text-[#E2E8F0]">{value}</p>
      </div>
    </div>
  )
}
