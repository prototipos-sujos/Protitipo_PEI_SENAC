'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Aluno } from '@/lib/types'

interface CadastroAlunoModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (aluno: Aluno) => void
}

export function CadastroAlunoModal({ isOpen, onClose, onSave }: CadastroAlunoModalProps) {
  const [formData, setFormData] = useState({
    nome: '',
    dataNascimento: '',
    curso: '',
    turno: '',
    turma: '',
    diagnostico: '',
    cid: '',
    responsavel: '',
    telefone: '',
    email: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const novoAluno: Aluno = {
      id: Date.now().toString(),
      nome: formData.nome,
      dataNascimento: formData.dataNascimento,
      idade: calcularIdade(formData.dataNascimento),
      curso: formData.curso,
      turno: formData.turno,
      turma: formData.turma,
      diagnostico: formData.diagnostico,
      cid: formData.cid,
      responsavel: formData.responsavel,
      telefone: formData.telefone,
      email: formData.email,
      dataCadastro: new Date().toISOString().split('T')[0],
      progresso: 0,
    }

    onSave(novoAluno)
    setFormData({
      nome: '',
      dataNascimento: '',
      curso: '',
      turno: '',
      turma: '',
      diagnostico: '',
      cid: '',
      responsavel: '',
      telefone: '',
      email: '',
    })
  }

  const calcularIdade = (dataNascimento: string): number => {
    const hoje = new Date()
    const nascimento = new Date(dataNascimento)
    let idade = hoje.getFullYear() - nascimento.getFullYear()
    const m = hoje.getMonth() - nascimento.getMonth()
    if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--
    }
    return idade
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-card p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="mb-6 text-xl font-bold text-foreground">Cadastrar Novo Aluno</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo *</Label>
              <Input
                id="nome"
                required
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Digite o nome completo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dataNascimento">Data de Nascimento *</Label>
              <Input
                id="dataNascimento"
                type="date"
                required
                value={formData.dataNascimento}
                onChange={(e) => setFormData({ ...formData, dataNascimento: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="curso">Curso *</Label>
              <Select
                value={formData.curso}
                onValueChange={(value) => setFormData({ ...formData, curso: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o curso" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Técnico em Informática">Técnico em Informática</SelectItem>
                  <SelectItem value="Técnico em Administração">Técnico em Administração</SelectItem>
                  <SelectItem value="Técnico em Enfermagem">Técnico em Enfermagem</SelectItem>
                  <SelectItem value="Técnico em Design Gráfico">Técnico em Design Gráfico</SelectItem>
                  <SelectItem value="Técnico em Contabilidade">Técnico em Contabilidade</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="turno">Turno *</Label>
              <Select
                value={formData.turno}
                onValueChange={(value) => setFormData({ ...formData, turno: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o turno" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Matutino">Matutino</SelectItem>
                  <SelectItem value="Vespertino">Vespertino</SelectItem>
                  <SelectItem value="Noturno">Noturno</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="turma">Turma *</Label>
              <Input
                id="turma"
                required
                value={formData.turma}
                onChange={(e) => setFormData({ ...formData, turma: e.target.value })}
                placeholder="Ex: TI-2024A"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="diagnostico">Diagnóstico *</Label>
              <Select
                value={formData.diagnostico}
                onValueChange={(value) => setFormData({ ...formData, diagnostico: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o diagnóstico" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Transtorno do Espectro Autista (TEA)">TEA - Transtorno do Espectro Autista</SelectItem>
                  <SelectItem value="Transtorno de Déficit de Atenção e Hiperatividade (TDAH)">TDAH</SelectItem>
                  <SelectItem value="Dislexia">Dislexia</SelectItem>
                  <SelectItem value="Deficiência Intelectual Leve">Deficiência Intelectual Leve</SelectItem>
                  <SelectItem value="Altas Habilidades/Superdotação">Altas Habilidades/Superdotação</SelectItem>
                  <SelectItem value="Outro">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cid">CID *</Label>
              <Input
                id="cid"
                required
                value={formData.cid}
                onChange={(e) => setFormData({ ...formData, cid: e.target.value })}
                placeholder="Ex: F84.0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="responsavel">Responsável *</Label>
              <Input
                id="responsavel"
                required
                value={formData.responsavel}
                onChange={(e) => setFormData({ ...formData, responsavel: e.target.value })}
                placeholder="Nome do responsável"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefone">Telefone</Label>
              <Input
                id="telefone"
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                placeholder="(68) 99999-0000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@exemplo.com"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Cadastrar Aluno
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
