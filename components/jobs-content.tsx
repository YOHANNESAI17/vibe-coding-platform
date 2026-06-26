"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Briefcase, Search, Filter, Eye, DollarSign, Shield, Zap, Users, CheckCircle, Activity, Terminal } from "lucide-react"
import type { Job } from "@/lib/types"

type JobsContentProps = {
  initialJobs: Job[]
}

export function JobsContent({ initialJobs }: JobsContentProps) {
  const [jobs] = useState<Job[]>(initialJobs)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [departmentFilter, setDepartmentFilter] = useState<string>("all")

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.department.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || job.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || job.department === departmentFilter
    return matchesSearch && matchesStatus && matchesDepartment
  })

  const departments = [...new Set(jobs.map((j) => j.department))]
  const statuses = ["Open", "Screening", "Filled", "Closed"]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-1 bg-gradient-to-b from-[#2563EB] to-[#38BDF8] rounded-full" />
          <div>
            <h1 className="text-4xl font-bold tracking-tight cyber-text">JOB MARKETPLACE</h1>
            <p className="text-[#94A3B8] mt-1">
              Browse open positions and manage job postings for AI agents
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
            <Filter className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-[#E2E8F0]">Filters</span>
          <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.2)]">
            <Activity className="h-4 w-4 text-[#38BDF8]" />
            <span className="text-sm font-semibold text-[#38BDF8]">{filteredJobs.length} positions</span>
          </div>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <Input
              placeholder="Search jobs..."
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
          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[#1E293B] border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent className="bg-[#1E293B] border-[rgba(56,189,248,0.2)]">
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <CyberJobCard key={job.id} job={job} />
        ))}
        {filteredJobs.length === 0 && (
          <div className="col-span-full glass-card rounded-xl p-8 text-center">
            <Terminal className="h-12 w-12 mx-auto text-[#64748B] mb-3" />
            <p className="text-[#94A3B8]">No jobs found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}

function CyberJobCard({ job }: { job: Job }) {
  return (
    <div className="glass-card rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] group">
      {/* Header */}
      <div className="p-5 border-b border-[rgba(56,189,248,0.1)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] shadow-lg group-hover:ai-pulse transition-all">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-[#E2E8F0] group-hover:text-[#38BDF8] transition-colors">{job.title}</h3>
              <p className="text-sm text-[#64748B]">{job.department}</p>
            </div>
          </div>
          <CyberStatusBadge status={job.status} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col gap-4">
        <p className="text-sm text-[#94A3B8] line-clamp-2">
          {job.task_description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-[rgba(15,23,42,0.5)] border border-[rgba(56,189,248,0.1)]">
            <DollarSign className="h-4 w-4 text-[#4ADE80]" />
            <span className="text-xs text-[#E2E8F0]">${job.budget_min || 0}-${job.budget_max || 0}/hr</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-[rgba(15,23,42,0.5)] border border-[rgba(56,189,248,0.1)]">
            <Zap className="h-4 w-4 text-[#FBBF24]" />
            <span className="text-xs text-[#E2E8F0]">Level {job.autonomy_level}</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-[rgba(15,23,42,0.5)] border border-[rgba(56,189,248,0.1)]">
            <Shield className="h-4 w-4 text-[#38BDF8]" />
            <CyberRiskBadge risk={job.risk_level} />
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-[rgba(15,23,42,0.5)] border border-[rgba(56,189,248,0.1)]">
            {job.human_approval_required ? (
              <>
                <Users className="h-4 w-4 text-[#A78BFA]" />
                <span className="text-xs text-[#E2E8F0]">Human Review</span>
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 text-[#4ADE80]" />
                <span className="text-xs text-[#E2E8F0]">Auto-approve</span>
              </>
            )}
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {job.required_skills?.slice(0, 3).map((skill) => (
            <span key={skill} className="px-2 py-0.5 rounded text-[10px] font-medium bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border border-[rgba(56,189,248,0.2)]">
              {skill}
            </span>
          ))}
          {(job.required_skills?.length || 0) > 3 && (
            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[rgba(148,163,184,0.1)] text-[#94A3B8] border border-[rgba(148,163,184,0.2)]">
              +{(job.required_skills?.length || 0) - 3} more
            </span>
          )}
        </div>

        {/* Action */}
        <div className="mt-auto pt-2">
          <JobDetailDialog job={job} />
        </div>
      </div>
    </div>
  )
}

function CyberStatusBadge({ status }: { status: Job["status"] }) {
  const styles: Record<Job["status"], { gradient: string; glow: string }> = {
    Open: { gradient: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)" },
    Screening: { gradient: "from-[#2563EB] to-[#38BDF8]", glow: "rgba(56,189,248,0.4)" },
    Filled: { gradient: "from-[#64748B] to-[#94A3B8]", glow: "rgba(148,163,184,0.3)" },
    Closed: { gradient: "from-[#334155] to-[#475569]", glow: "rgba(71,85,105,0.3)" },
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

function CyberRiskBadge({ risk }: { risk: Job["risk_level"] }) {
  const colors: Record<Job["risk_level"], string> = {
    Low: "#4ADE80",
    Medium: "#FBBF24",
    High: "#FB923C",
    Critical: "#F87171",
  }
  return (
    <span className="text-xs font-semibold" style={{ color: colors[risk] }}>
      {risk}
    </span>
  )
}

function JobDetailDialog({ job }: { job: Job }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] hover:from-[#1D4ED8] hover:to-[#0EA5E9] text-white border-0 shadow-[0_0_15px_rgba(56,189,248,0.3)] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] transition-all">
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <DialogTitle className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] ai-pulse">
                <Briefcase className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-xl cyber-text">{job.title}</span>
                <p className="text-sm font-normal text-[#94A3B8]">
                  {job.department}
                </p>
              </div>
            </DialogTitle>
            <CyberStatusBadge status={job.status} />
          </div>
          <DialogDescription className="pt-2 text-[#94A3B8]">
            {job.task_description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <CyberInfoCard icon={DollarSign} label="Budget Range" value={`$${job.budget_min || 0} - $${job.budget_max || 0}/hr`} />
            <CyberInfoCard icon={Zap} label="Autonomy Level" value={`Level ${job.autonomy_level}/5`} />
            <CyberInfoCard icon={Shield} label="Risk Level" value={job.risk_level} />
            <CyberInfoCard icon={Users} label="Approval Required" value={job.human_approval_required ? "Human Review" : "Auto-approval"} />
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {job.required_skills?.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border border-[rgba(56,189,248,0.2)]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Required Tools</h4>
            <div className="flex flex-wrap gap-2">
              {job.required_tools?.map((tool) => (
                <span key={tool} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[rgba(74,222,128,0.1)] text-[#4ADE80] border border-[rgba(74,222,128,0.2)]">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {job.evaluation_criteria && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#E2E8F0]">Evaluation Criteria</h4>
              <div className="text-sm text-[#94A3B8] rounded-xl bg-[rgba(15,23,42,0.7)] border border-[rgba(56,189,248,0.15)] p-4">
                {job.evaluation_criteria}
              </div>
            </div>
          )}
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
