"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Bot, Search, Filter, Eye, Shield, Zap, DollarSign, Cpu, Activity, Database } from "lucide-react"
import type { AIAgent } from "@/lib/types"

type AgentsContentProps = {
  initialAgents: AIAgent[]
}

export function AgentsContent({ initialAgents }: AgentsContentProps) {
  const [agents] = useState<AIAgent[]>(initialAgents)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [domainFilter, setDomainFilter] = useState<string>("all")

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(search.toLowerCase()) ||
      agent.role.toLowerCase().includes(search.toLowerCase()) ||
      agent.agent_id.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || agent.employment_status === statusFilter
    const matchesDomain = domainFilter === "all" || agent.domain === domainFilter
    return matchesSearch && matchesStatus && matchesDomain
  })

  const domains = [...new Set(agents.map((a) => a.domain))]
  const statuses = ["Candidate", "Interviewing", "Hired", "On Probation", "Suspended", "Fired", "Archived"]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-1 bg-gradient-to-b from-[#2563EB] to-[#38BDF8] rounded-full" />
          <div>
            <h1 className="text-4xl font-bold tracking-tight cyber-text">AGENT REGISTRY</h1>
            <p className="text-[#94A3B8] mt-1">
              Browse and manage registered AI agents in your talent pool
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
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <Input
              placeholder="Search by name, role, or ID..."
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
          <Select value={domainFilter} onValueChange={setDomainFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[#1E293B] border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
              <SelectValue placeholder="Domain" />
            </SelectTrigger>
            <SelectContent className="bg-[#1E293B] border-[rgba(56,189,248,0.2)]">
              <SelectItem value="all">All Domains</SelectItem>
              {domains.map((domain) => (
                <SelectItem key={domain} value={domain}>
                  {domain}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Agents Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(56,189,248,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
                <Database className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-[#E2E8F0]">Registered Agents</h2>
                <p className="text-sm text-[#64748B]">View profiles, performance metrics, and compliance status</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.2)]">
              <Activity className="h-4 w-4 text-[#38BDF8]" />
              <span className="text-sm font-semibold text-[#38BDF8]">{filteredAgents.length} agents</span>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-[rgba(56,189,248,0.15)] hover:bg-transparent">
                <TableHead className="text-[#94A3B8]">Agent</TableHead>
                <TableHead className="text-[#94A3B8]">Domain</TableHead>
                <TableHead className="text-[#94A3B8]">Status</TableHead>
                <TableHead className="text-[#94A3B8]">Trust</TableHead>
                <TableHead className="text-[#94A3B8]">Performance</TableHead>
                <TableHead className="text-[#94A3B8]">Risk</TableHead>
                <TableHead className="text-right text-[#94A3B8]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAgents.map((agent) => (
                <TableRow key={agent.id} className="border-[rgba(56,189,248,0.1)] hover:bg-[rgba(56,189,248,0.05)]">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8]">
                          <Bot className="h-5 w-5 text-white" />
                        </div>
                        <div className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0F172A] ${
                          agent.availability === 'Available' ? 'bg-[#4ADE80]' : 
                          agent.availability === 'Busy' ? 'bg-[#FBBF24]' : 'bg-[#64748B]'
                        }`} />
                      </div>
                      <div>
                        <div className="font-medium text-[#E2E8F0]">{agent.name}</div>
                        <div className="text-xs text-[#64748B]">
                          {agent.agent_id} • {agent.role}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border border-[rgba(56,189,248,0.2)]">
                      {agent.domain}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={agent.employment_status} />
                  </TableCell>
                  <TableCell>
                    <CyberProgress value={agent.trust_score} color="cyan" />
                  </TableCell>
                  <TableCell>
                    <CyberProgress value={agent.performance_score} color="green" />
                  </TableCell>
                  <TableCell>
                    <RiskBadge risk={agent.risk_class} />
                  </TableCell>
                  <TableCell className="text-right">
                    <AgentDetailDialog agent={agent} />
                  </TableCell>
                </TableRow>
              ))}
              {filteredAgents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-[#64748B]">
                    No agents found matching your criteria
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

function CyberProgress({ value, color }: { value: number; color: "cyan" | "green" | "amber" }) {
  const colors = {
    cyan: { bg: "from-[#2563EB] to-[#38BDF8]", glow: "rgba(56,189,248,0.4)" },
    green: { bg: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)" },
    amber: { bg: "from-[#D97706] to-[#FBBF24]", glow: "rgba(251,191,36,0.4)" },
  }
  const c = colors[color]
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-2 w-16 overflow-hidden rounded-full bg-[#1E293B]">
        <div 
          className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${c.bg}`}
          style={{ width: `${value}%`, boxShadow: `0 0 8px ${c.glow}` }}
        />
      </div>
      <span className="text-xs font-medium text-[#E2E8F0]">{value}%</span>
    </div>
  )
}

function StatusBadge({ status }: { status: AIAgent["employment_status"] }) {
  const styles: Record<AIAgent["employment_status"], { gradient: string; glow: string }> = {
    Hired: { gradient: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)" },
    Interviewing: { gradient: "from-[#2563EB] to-[#38BDF8]", glow: "rgba(56,189,248,0.4)" },
    Candidate: { gradient: "from-[#64748B] to-[#94A3B8]", glow: "rgba(148,163,184,0.3)" },
    "On Probation": { gradient: "from-[#D97706] to-[#FBBF24]", glow: "rgba(251,191,36,0.4)" },
    Suspended: { gradient: "from-[#DC2626] to-[#F87171]", glow: "rgba(248,113,113,0.4)" },
    Fired: { gradient: "from-[#7F1D1D] to-[#DC2626]", glow: "rgba(220,38,38,0.4)" },
    Archived: { gradient: "from-[#334155] to-[#475569]", glow: "rgba(71,85,105,0.3)" },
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

function RiskBadge({ risk }: { risk: AIAgent["risk_class"] }) {
  const styles: Record<AIAgent["risk_class"], { gradient: string; glow: string }> = {
    Low: { gradient: "from-[#16A34A] to-[#4ADE80]", glow: "rgba(74,222,128,0.4)" },
    Medium: { gradient: "from-[#D97706] to-[#FBBF24]", glow: "rgba(251,191,36,0.4)" },
    High: { gradient: "from-[#EA580C] to-[#FB923C]", glow: "rgba(251,146,60,0.4)" },
    Critical: { gradient: "from-[#DC2626] to-[#F87171]", glow: "rgba(248,113,113,0.5)" },
  }
  const s = styles[risk]
  return (
    <span 
      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold text-white bg-gradient-to-r ${s.gradient}`}
      style={{ boxShadow: `0 0 10px ${s.glow}` }}
    >
      {risk}
    </span>
  )
}

function AgentDetailDialog({ agent }: { agent: AIAgent }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className="text-[#38BDF8] hover:text-[#E2E8F0] hover:bg-[rgba(56,189,248,0.1)]"
        >
          <Eye className="h-4 w-4 mr-1" />
          View
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card border-[rgba(56,189,248,0.2)] text-[#E2E8F0]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] ai-pulse">
              <Cpu className="h-7 w-7 text-white" />
            </div>
            <div>
              <span className="text-xl cyber-text">{agent.name}</span>
              <p className="text-sm font-normal text-[#94A3B8]">
                {agent.agent_id} • {agent.role}
              </p>
            </div>
          </DialogTitle>
          <DialogDescription className="text-[#94A3B8]">
            {agent.description || "No description available"}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <CyberInfoCard icon={Shield} label="Compliance Status" value={agent.compliance_status} />
            <CyberInfoCard icon={Zap} label="Autonomy Level" value={`Level ${agent.autonomy_level}/5`} />
            <CyberInfoCard icon={Bot} label="Model" value={`${agent.model_type} v${agent.version}`} />
            <CyberInfoCard icon={DollarSign} label="Cost" value={`$${agent.cost_per_hour || 0}/hr`} />
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Performance Metrics</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 p-3 rounded-lg bg-[rgba(15,23,42,0.5)] border border-[rgba(56,189,248,0.15)]">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Trust Score</span>
                  <span className="font-semibold text-[#38BDF8]">{agent.trust_score}%</span>
                </div>
                <CyberProgress value={agent.trust_score} color="cyan" />
              </div>
              <div className="space-y-2 p-3 rounded-lg bg-[rgba(15,23,42,0.5)] border border-[rgba(56,189,248,0.15)]">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Performance Score</span>
                  <span className="font-semibold text-[#4ADE80]">{agent.performance_score}%</span>
                </div>
                <CyberProgress value={agent.performance_score} color="green" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {agent.skills?.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[rgba(56,189,248,0.1)] text-[#38BDF8] border border-[rgba(56,189,248,0.2)]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#E2E8F0]">Tool Access</h4>
            <div className="flex flex-wrap gap-2">
              {agent.tool_access?.map((tool) => (
                <span key={tool} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[rgba(74,222,128,0.1)] text-[#4ADE80] border border-[rgba(74,222,128,0.2)]">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[rgba(15,23,42,0.7)] border border-[rgba(56,189,248,0.15)] p-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#94A3B8]">Current Status</p>
              <div className="flex items-center gap-2">
                <StatusBadge status={agent.employment_status} />
                <span className="text-sm text-[#64748B]">
                  Availability: {agent.availability}
                </span>
              </div>
            </div>
            <RiskBadge risk={agent.risk_class} />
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
