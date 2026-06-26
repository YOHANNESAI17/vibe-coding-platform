import { createClient } from "@/lib/supabase/server"
import type { DashboardStats } from "@/lib/types"

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient()
  
  const [agentsResult, hiredResult, jobsResult, applicationsResult] = await Promise.all([
    supabase.from("ai_agents").select("trust_score, performance_score", { count: "exact" }),
    supabase.from("ai_agents").select("*", { count: "exact", head: true }).eq("employment_status", "Hired"),
    supabase.from("jobs").select("*", { count: "exact", head: true }).eq("status", "Open"),
    supabase.from("applications").select("*", { count: "exact", head: true }).in("status", ["Applied", "Shortlisted", "Interviewing", "Offered"]),
  ])

  const agents = agentsResult.data || []
  const totalAgents = agentsResult.count || 0
  const hiredAgents = hiredResult.count || 0
  const openJobs = jobsResult.count || 0
  const activeApplications = applicationsResult.count || 0

  const avgTrustScore = agents.length > 0
    ? Math.round(agents.reduce((acc, a) => acc + (a.trust_score || 0), 0) / agents.length)
    : 0

  const avgPerformance = agents.length > 0
    ? Math.round(agents.reduce((acc, a) => acc + (a.performance_score || 0), 0) / agents.length)
    : 0

  return {
    totalAgents,
    hiredAgents,
    openJobs,
    activeApplications,
    avgTrustScore,
    avgPerformance,
  }
}
