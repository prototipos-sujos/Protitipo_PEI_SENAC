'use client'

import Link from 'next/link'
import { ArrowLeft, Mail, Phone, Calendar, BookOpen, Clock, User as UserIcon, FileText, Edit } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockAlunos } from '@/lib/mock-data'

interface AlunoDetailsProps {
  alunoId: string
}

export function AlunoDetails({ alunoId }: AlunoDetailsProps) {
  const aluno = mockAlunos.find((a) => a.id === alunoId)

  if (!aluno) {
    return (
      <Card className="border-border/50 bg-card p-12 text-center">
        <p className="text-muted-foreground">Aluno não encontrado.</p>
        <Button asChild className="mt-4">
          <Link href="/alunos">Voltar para lista</Link>
        </Button>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button asChild variant="ghost" className="gap-2">
        <Link href="/alunos">
          <ArrowLeft className="h-4 w-4" />
          Voltar para lista
        </Link>
      </Button>

      {/* Header Card */}
      <Card className="border-border/50 bg-card shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                {aluno.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{aluno.nome}</h2>
                <p className="text-muted-foreground">{aluno.curso}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {aluno.diagnostico}
                  </span>
                  <span className="text-xs text-muted-foreground">CID: {aluno.cid}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </Button>
              <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                <Link href={`/pei/${aluno.id}`}>
                  <FileText className="mr-2 h-4 w-4" />
                  Criar PEI
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Academic Info */}
        <Card className="border-border/50 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen className="h-4 w-4 text-primary" />
              Informações Acadêmicas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Turma:</span>
              <span className="font-medium text-foreground">{aluno.turma}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Turno:</span>
              <span className="font-medium text-foreground">{aluno.turno}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Idade:</span>
              <span className="font-medium text-foreground">{aluno.idade} anos</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Data de Nascimento:</span>
              <span className="font-medium text-foreground">
                {new Date(aluno.dataNascimento).toLocaleDateString('pt-BR')}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="border-border/50 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <UserIcon className="h-4 w-4 text-primary" />
              Responsável
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm">
              <span className="text-muted-foreground">Nome:</span>
              <p className="font-medium text-foreground">{aluno.responsavel}</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">{aluno.telefone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">{aluno.email}</span>
            </div>
          </CardContent>
        </Card>

        {/* Progress Info */}
        <Card className="border-border/50 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="h-4 w-4 text-primary" />
              Progresso PEI
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Conclusão:</span>
                <span className="font-medium text-foreground">{aluno.progresso}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-secondary transition-all"
                  style={{ width: `${aluno.progresso}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Data de Cadastro:</span>
              <span className="font-medium text-foreground">
                {new Date(aluno.dataCadastro).toLocaleDateString('pt-BR')}
              </span>
            </div>
            {aluno.ultimoRelatorio && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Último Relatório:</span>
                <span className="font-medium text-foreground">
                  {new Date(aluno.ultimoRelatorio).toLocaleDateString('pt-BR')}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-border/50 bg-card shadow-sm">
        <CardHeader>
          <CardTitle>Histórico de Atividades</CardTitle>
          <CardDescription>Últimas atualizações relacionadas ao aluno</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { date: '18/04/2024', action: 'Relatório PEI atualizado', type: 'update' },
              { date: '10/04/2024', action: 'Reunião com responsável realizada', type: 'meeting' },
              { date: '01/04/2024', action: 'Avaliação bimestral concluída', type: 'evaluation' },
              { date: '15/03/2024', action: 'Plano de Intervenção revisado', type: 'revision' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 rounded-lg border border-border/50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
