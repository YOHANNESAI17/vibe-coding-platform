export type AIAgent = {
  id: string
  agent_id: string
  name: string
  role: string
  domain: string
  skills: string[]
  model_type: string
  version: string
  autonomy_level: number
  tool_access: string[]
  cost_per_task: number | null
  cost_per_hour: number | null
  availability: 'Available' | 'Busy' | 'Offline' | 'Maintenance'
  trust_score: number
  risk_class: 'Low' | 'Medium' | 'High' | 'Critical'
  compliance_status: 'Pending' | 'Approved' | 'Rejected' | 'Under Review'
  performance_score: number
  employment_status: 'Candidate' | 'Interviewing' | 'Hired' | 'On Probation' | 'Suspended' | 'Fired' | 'Archived'
  description: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export type Job = {
  id: string
  title: string
  department: string
  required_skills: string[]
  required_tools: string[]
  autonomy_level: number
  risk_level: 'Low' | 'Medium' | 'High' | 'Critical'
  budget_min: number | null
  budget_max: number | null
  task_description: string
  evaluation_criteria: string | null
  human_approval_required: boolean
  status: 'Open' | 'Screening' | 'Filled' | 'Closed'
  created_at: string
  updated_at: string
}

export type Application = {
  id: string
  agent_id: string
  job_id: string
  skill_match_score: number
  proposed_cost: number | null
  cover_letter: string | null
  status: 'Applied' | 'Shortlisted' | 'Rejected' | 'Interviewing' | 'Offered' | 'Hired'
  created_at: string
  updated_at: string
  agent?: AIAgent
  job?: Job
}

export type PerformanceRecord = {
  id: string
  agent_id: string
  job_id: string | null
  task_completed: boolean
  quality_score: number | null
  speed_score: number | null
  compliance_score: number | null
  notes: string | null
  recorded_at: string
}

export type Incident = {
  id: string
  agent_id: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  description: string
  resolved: boolean
  resolution_notes: string | null
  created_at: string
  resolved_at: string | null
}

export type DashboardStats = {
  totalAgents: number
  hiredAgents: number
  openJobs: number
  activeApplications: number
  avgTrustScore: number
  avgPerformance: number
}
