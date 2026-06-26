import { Navigation } from "@/components/navigation"
import { AgentsContent } from "@/components/agents-content"
import { createClient } from "@/lib/supabase/server"

export default async function AgentsPage() {
  const supabase = await createClient()
  const { data: agents } = await supabase
    .from("ai_agents")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <AgentsContent initialAgents={agents || []} />
      </main>
    </div>
  )
}
