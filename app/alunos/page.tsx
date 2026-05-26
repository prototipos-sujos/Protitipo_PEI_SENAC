import { Sidebar } from '@/components/sidebar'
import { AlunosContent } from '@/components/alunos-content'

export default function AlunosPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Alunos</h1>
          <p className="text-muted-foreground">Gerencie os alunos e seus planos de ensino individualizados</p>
        </div>
        <AlunosContent />
      </main>
    </div>
  )
}
