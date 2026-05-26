import type { Aluno, ChatMessage, PEIDocument } from './types'

export const mockAlunos: Aluno[] = [
  {
    id: '1',
    nome: 'João Pedro Silva',
    dataNascimento: '2010-03-15',
    idade: 16,
    curso: 'Técnico em Informática',
    turno: 'Matutino',
    turma: 'TI-2024A',
    diagnostico: 'Transtorno do Espectro Autista (TEA)',
    cid: 'F84.0',
    responsavel: 'Maria da Silva',
    telefone: '(68) 99999-1234',
    email: 'maria.silva@email.com',
    dataCadastro: '2024-02-01',
    ultimoRelatorio: '2024-04-15',
    progresso: 65,
  },
  {
    id: '2',
    nome: 'Ana Clara Santos',
    dataNascimento: '2009-07-22',
    idade: 17,
    curso: 'Técnico em Administração',
    turno: 'Vespertino',
    turma: 'ADM-2024B',
    diagnostico: 'Transtorno de Déficit de Atenção e Hiperatividade (TDAH)',
    cid: 'F90.0',
    responsavel: 'José Santos',
    telefone: '(68) 99888-5678',
    email: 'jose.santos@email.com',
    dataCadastro: '2024-01-15',
    ultimoRelatorio: '2024-04-10',
    progresso: 78,
  },
  {
    id: '3',
    nome: 'Lucas Oliveira',
    dataNascimento: '2011-11-08',
    idade: 15,
    curso: 'Técnico em Enfermagem',
    turno: 'Matutino',
    turma: 'ENF-2024A',
    diagnostico: 'Dislexia',
    cid: 'F81.0',
    responsavel: 'Fernanda Oliveira',
    telefone: '(68) 99777-9012',
    email: 'fernanda.oliveira@email.com',
    dataCadastro: '2024-03-01',
    progresso: 45,
  },
  {
    id: '4',
    nome: 'Mariana Costa',
    dataNascimento: '2010-05-30',
    idade: 16,
    curso: 'Técnico em Design Gráfico',
    turno: 'Noturno',
    turma: 'DG-2024A',
    diagnostico: 'Transtorno do Espectro Autista (TEA) - Nível 1',
    cid: 'F84.0',
    responsavel: 'Roberto Costa',
    telefone: '(68) 99666-3456',
    email: 'roberto.costa@email.com',
    dataCadastro: '2024-02-20',
    ultimoRelatorio: '2024-04-18',
    progresso: 82,
  },
  {
    id: '5',
    nome: 'Pedro Henrique Lima',
    dataNascimento: '2009-09-12',
    idade: 17,
    curso: 'Técnico em Informática',
    turno: 'Matutino',
    turma: 'TI-2024A',
    diagnostico: 'Deficiência Intelectual Leve',
    cid: 'F70',
    responsavel: 'Carla Lima',
    telefone: '(68) 99555-7890',
    email: 'carla.lima@email.com',
    dataCadastro: '2024-01-20',
    ultimoRelatorio: '2024-04-05',
    progresso: 55,
  },
]

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Olá! Sou o assistente de IA do Sistema PEI SENAC. Vamos iniciar a elaboração do Plano de Ensino Individualizado. Para começar, quais são as principais habilidades e potencialidades atuais do aluno no curso técnico?',
    timestamp: new Date(),
  },
]

export const initialPEIDocument: PEIDocument = {
  diagnosticoInicial: '',
  metasObjetivos: '',
  adaptacoesCurriculares: '',
  recursosNecessarios: '',
  avaliacaoAcompanhamento: '',
  observacoes: '',
}

export const mockPEIResponses: Record<string, Partial<PEIDocument>> = {
  habilidades: {
    diagnosticoInicial: 'O aluno apresenta bom raciocínio lógico e demonstra interesse pela área de tecnologia. Possui facilidade com conceitos visuais e práticos, porém apresenta dificuldades na comunicação verbal e interação social com colegas.',
  },
  metas: {
    metasObjetivos: '1. Desenvolver habilidades de comunicação para apresentações orais\n2. Aumentar a participação em atividades colaborativas\n3. Melhorar a organização e gestão do tempo nas atividades práticas\n4. Alcançar autonomia na execução de projetos do curso técnico',
  },
  adaptacoes: {
    adaptacoesCurriculares: '• Utilização de recursos visuais e materiais concretos para explicação de conceitos\n• Tempo adicional para realização de avaliações (30% a mais)\n• Ambiente tranquilo e com menor estímulo sensorial para atividades avaliativas\n• Divisão de tarefas complexas em etapas menores e bem definidas\n• Uso de tecnologia assistiva quando necessário',
  },
  recursos: {
    recursosNecessarios: '• Computador com software específico de apoio à aprendizagem\n• Fones de ouvido com cancelamento de ruído\n• Material didático adaptado com apoio visual\n• Cronograma visual das atividades diárias\n• Espaço reservado para momentos de regulação sensorial',
  },
  avaliacao: {
    avaliacaoAcompanhamento: 'O acompanhamento será realizado através de:\n• Reuniões quinzenais com a equipe pedagógica\n• Relatórios mensais de progresso\n• Avaliação contínua e processual\n• Feedback constante ao aluno e família\n• Revisão trimestral das metas e estratégias',
  },
}

export const aiSuggestions = [
  'O aluno demonstra bom raciocínio lógico',
  'Apresenta dificuldades na comunicação verbal',
  'Tem interesse pela área de tecnologia',
  'Necessita de suporte para interação social',
]
