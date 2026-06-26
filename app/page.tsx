import { Navigation } from "@/components/navigation"
import { DashboardContent } from "@/components/dashboard-content"
import { getDashboardStats } from "@/lib/actions"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const stats = await getDashboardStats()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <DashboardContent stats={stats} />
      </main>
    </div>
  )
}
