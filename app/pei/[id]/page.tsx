import { Sidebar } from '@/components/sidebar'
import { PEIContent } from '@/components/pei-content'

interface PEIAlunoPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function PEIAlunoPage({ params }: PEIAlunoPageProps) {
  const { id } = await params

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 flex-1 p-6">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-foreground">Elaboração de PEI</h1>
          <p className="text-muted-foreground">Utilize o assistente de IA para criar o Plano de Ensino Individualizado</p>
        </div>
        <PEIContent alunoId={id} />
      </main>
    </div>
  )
}
