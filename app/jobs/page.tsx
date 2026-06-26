import { Navigation } from "@/components/navigation"
import { JobsContent } from "@/components/jobs-content"
import { createClient } from "@/lib/supabase/server"

export default async function JobsPage() {
  const supabase = await createClient()
  const { data: jobs } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <JobsContent initialJobs={jobs || []} />
      </main>
    </div>
  )
}
