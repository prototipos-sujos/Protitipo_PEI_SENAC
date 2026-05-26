import { Sidebar } from '@/components/sidebar'
import { AlunoDetails } from '@/components/aluno-details'

interface AlunoPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function AlunoPage({ params }: AlunoPageProps) {
  const { id } = await params

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 flex-1 p-6">
        <AlunoDetails alunoId={id} />
      </main>
    </div>
  )
}
