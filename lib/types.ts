export interface Aluno {
  id: string
  nome: string
  dataNascimento: string
  idade: number
  curso: string
  turno: string
  turma: string
  diagnostico: string
  cid: string
  responsavel: string
  telefone: string
  email: string
  foto?: string
  dataCadastro: string
  ultimoRelatorio?: string
  progresso: number
}

export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
  timestamp: Date
}

export interface PEIDocument {
  diagnosticoInicial: string
  metasObjetivos: string
  adaptacoesCurriculares: string
  recursosNecessarios: string
  avaliacaoAcompanhamento: string
  observacoes: string
}
