import { Sidebar } from '@/components/sidebar'
import { DashboardContent } from '@/components/dashboard-content'

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do sistema de relatórios PEI</p>
        </div>
        <DashboardContent />
      </main>
    </div>
  )
}
