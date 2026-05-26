'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Plus, MoreHorizontal, FileText, Edit, Trash2, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAlunos } from '@/lib/alunos-context'
import type { Aluno } from '@/lib/types'
import { CadastroAlunoModal } from './cadastro-aluno-modal'

export function AlunosContent() {
  const [searchTerm, setSearchTerm] = useState('')
  const { alunos, addAluno, removeAluno } = useAlunos()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredAlunos = alunos.filter(
    (aluno) =>
      aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aluno.curso.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aluno.diagnostico.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddAluno = (novoAluno: Aluno) => {
    addAluno(novoAluno)
    setIsModalOpen(false)
  }

  const handleDeleteAluno = (id: string) => {
    removeAluno(id)
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Add Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome, curso ou diagnóstico..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Novo Aluno
        </Button>
      </div>

      {/* Students Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredAlunos.map((aluno) => (
          <Card key={aluno.id} className="border-border/50 bg-card shadow-sm transition-shadow hover:shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                    {aluno.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div>
                    <CardTitle className="text-base text-foreground">{aluno.nome}</CardTitle>
                    <CardDescription className="text-sm">{aluno.curso}</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/alunos/${aluno.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        Ver Detalhes
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/pei/${aluno.id}`}>
                        <FileText className="mr-2 h-4 w-4" />
                        Criar PEI
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="text-destructive"
                      onClick={() => handleDeleteAluno(aluno.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Diagnóstico:</span>
                  <span className="max-w-[180px] truncate text-right font-medium text-foreground" title={aluno.diagnostico}>
                    {aluno.diagnostico}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">CID:</span>
                  <span className="font-medium text-foreground">{aluno.cid}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Turma:</span>
                  <span className="font-medium text-foreground">{aluno.turma}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Turno:</span>
                  <span className="font-medium text-foreground">{aluno.turno}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progresso PEI:</span>
                  <span className="font-medium text-foreground">{aluno.progresso}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-secondary transition-all"
                    style={{ width: `${aluno.progresso}%` }}
                  />
                </div>
              </div>

              {/* Action Button */}
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href={`/pei/${aluno.id}`}>
                  <FileText className="mr-2 h-4 w-4" />
                  Acessar PEI
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAlunos.length === 0 && (
        <Card className="border-border/50 bg-card p-12 text-center">
          <p className="text-muted-foreground">Nenhum aluno encontrado.</p>
        </Card>
      )}

      {/* Modal de Cadastro */}
      <CadastroAlunoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddAluno}
      />
    </div>
  )
}
