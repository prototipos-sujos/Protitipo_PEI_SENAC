'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { mockAlunos as initialAlunos } from './mock-data'
import type { Aluno } from './types'

interface AlunosContextType {
  alunos: Aluno[]
  addAluno: (aluno: Aluno) => void
  removeAluno: (id: string) => void
  updateAluno: (id: string, data: Partial<Aluno>) => void
  relatoriosGerados: number
  incrementRelatorios: () => void
}

const AlunosContext = createContext<AlunosContextType | undefined>(undefined)

export function AlunosProvider({ children }: { children: ReactNode }) {
  const [alunos, setAlunos] = useState<Aluno[]>(initialAlunos)
  const [relatoriosGerados, setRelatoriosGerados] = useState(23)

  const addAluno = useCallback((aluno: Aluno) => {
    setAlunos(prev => [aluno, ...prev])
  }, [])

  const removeAluno = useCallback((id: string) => {
    setAlunos(prev => prev.filter(a => a.id !== id))
  }, [])

  const updateAluno = useCallback((id: string, data: Partial<Aluno>) => {
    setAlunos(prev => prev.map(a => a.id === id ? { ...a, ...data } : a))
  }, [])

  const incrementRelatorios = useCallback(() => {
    setRelatoriosGerados(prev => prev + 1)
  }, [])

  return (
    <AlunosContext.Provider value={{ 
      alunos, 
      addAluno, 
      removeAluno, 
      updateAluno,
      relatoriosGerados,
      incrementRelatorios
    }}>
      {children}
    </AlunosContext.Provider>
  )
}

export function useAlunos() {
  const context = useContext(AlunosContext)
  if (context === undefined) {
    throw new Error('useAlunos must be used within an AlunosProvider')
  }
  return context
}
