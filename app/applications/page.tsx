import { Navigation } from "@/components/navigation"
import { ApplicationsContent } from "@/components/applications-content"
import { createClient } from "@/lib/supabase/server"

export default async function ApplicationsPage() {
  const supabase = await createClient()
  
  const { data: applications } = await supabase
    .from("applications")
    .select(`
      *,
      agent:ai_agents(*),
      job:jobs(*)
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <ApplicationsContent initialApplications={applications || []} />
      </main>
    </div>
  )
}
