'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { Send, Bot, User, Download, FileText, Sparkles, Check, Wand2, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { useAlunos } from '@/lib/alunos-context'
import type { Aluno, ChatMessage, PEIDocument } from '@/lib/types'
import { jsPDF } from 'jspdf'

interface PEIContentProps {
  alunoId: string
}

const aiQuestions = [
  {
    id: 'habilidades',
    question: 'Quais são as principais habilidades e potencialidades atuais do aluno no curso técnico?',
    section: 'diagnosticoInicial',
    suggestions: [
      'O aluno demonstra bom raciocínio lógico e capacidade de resolver problemas de forma sistemática.',
      'Apresenta interesse genuíno pela área do curso e participa ativamente das aulas práticas.',
      'Possui facilidade com atividades visuais e consegue compreender conceitos quando apresentados de forma concreta.',
      'Demonstra criatividade na resolução de tarefas e boa memória para procedimentos técnicos.',
    ]
  },
  {
    id: 'dificuldades',
    question: 'Quais são as principais dificuldades observadas que impactam o aprendizado?',
    section: 'diagnosticoInicial',
    suggestions: [
      'Apresenta dificuldades na comunicação verbal e na interação social com colegas.',
      'Tem dificuldade em manter o foco por períodos prolongados e se distrai facilmente.',
      'Demonstra ansiedade em situações de avaliação ou quando precisa apresentar trabalhos.',
      'Necessita de mais tempo para processar informações novas e complexas.',
    ]
  },
  {
    id: 'metas',
    question: 'Quais são as metas de aprendizagem que você gostaria de estabelecer para este bimestre?',
    section: 'metasObjetivos',
    suggestions: [
      'Desenvolver habilidades de comunicação para apresentações orais em grupo.',
      'Aumentar a participação em atividades colaborativas e trabalhos em equipe.',
      'Melhorar a organização e gestão do tempo nas atividades práticas do curso.',
      'Alcançar autonomia na execução de projetos técnicos de média complexidade.',
      'Desenvolver estratégias de autorregulação emocional em situações de pressão.',
    ]
  },
  {
    id: 'adaptacoes',
    question: 'Que tipos de adaptações curriculares e metodológicas seriam mais adequadas?',
    section: 'adaptacoesCurriculares',
    suggestions: [
      'Utilização de recursos visuais, vídeos e materiais concretos para explicação de conceitos.',
      'Tempo adicional de 30% para realização de avaliações escritas e práticas.',
      'Ambiente tranquilo e com menor estímulo sensorial para atividades avaliativas.',
      'Divisão de tarefas complexas em etapas menores e bem definidas com checklist.',
      'Instruções claras, objetivas e preferencialmente por escrito.',
      'Avaliação contínua e processual, com menor peso em provas tradicionais.',
    ]
  },
  {
    id: 'recursos',
    question: 'Quais recursos pedagógicos e tecnológicos seriam necessários?',
    section: 'recursosNecessarios',
    suggestions: [
      'Computador com software específico de apoio à aprendizagem e acessibilidade.',
      'Fones de ouvido com cancelamento de ruído para momentos de concentração.',
      'Material didático adaptado com apoio visual e linguagem simplificada.',
      'Cronograma visual das atividades diárias e semanais.',
      'Espaço reservado para momentos de regulação sensorial quando necessário.',
      'Aplicativos de organização e gerenciamento de tarefas.',
    ]
  },
  {
    id: 'avaliacao',
    question: 'Como você planeja realizar a avaliação e o acompanhamento do progresso?',
    section: 'avaliacaoAcompanhamento',
    suggestions: [
      'Reuniões quinzenais com a equipe pedagógica para discussão de casos.',
      'Relatórios mensais de progresso compartilhados com a família.',
      'Avaliação contínua e processual com feedback imediato ao aluno.',
      'Revisão trimestral das metas e estratégias conforme evolução.',
      'Registro sistemático de observações em diário de bordo.',
      'Comunicação constante com a família via aplicativo ou agenda.',
    ]
  },
]

const initialPEIDocument: PEIDocument = {
  diagnosticoInicial: '',
  metasObjetivos: '',
  adaptacoesCurriculares: '',
  recursosNecessarios: '',
  avaliacaoAcompanhamento: '',
  observacoes: '',
}

export function PEIContent({ alunoId }: PEIContentProps) {
  const { alunos, incrementRelatorios, updateAluno } = useAlunos()
  const aluno = alunos.find((a) => a.id === alunoId) || alunos[0]
  
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: `Olá! Sou o assistente de IA do Sistema PEI SENAC. Vamos iniciar a elaboração do Plano de Ensino Individualizado para ${aluno?.nome || 'o aluno'}.\n\n${aiQuestions[0].question}`,
        timestamp: new Date(),
      },
    ])
  }, [aluno?.nome])
  const [inputValue, setInputValue] = useState('')
  const [peiDocument, setPeiDocument] = useState<PEIDocument>(initialPEIDocument)
  const [currentStep, setCurrentStep] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedSuggestions, setSelectedSuggestions] = useState<string[]>([])
  const [isComplete, setIsComplete] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const formalizeWithAI = (userInput: string, questionId: string): string => {
    // Simula processamento de PLN para formalizar e elaborar o texto
    const formalizations: Record<string, (text: string) => string> = {
      habilidades: (text) => {
        return `Conforme observações pedagógicas realizadas, o(a) aluno(a) apresenta as seguintes habilidades e potencialidades identificadas:\n\n${text}\n\nEstas características evidenciam um perfil de aprendizagem que pode ser potencializado através de estratégias pedagógicas adequadas, respeitando o tempo e a forma individual de aprendizado.`
      },
      dificuldades: (text) => {
        return `Com base na avaliação diagnóstica e acompanhamento contínuo, foram identificadas as seguintes barreiras ao processo de aprendizagem:\n\n${text}\n\nEssas dificuldades serão consideradas no planejamento das intervenções pedagógicas, buscando minimizar seus impactos através de estratégias diferenciadas e suporte especializado.`
      },
      metas: (text) => {
        return `Considerando as potencialidades e necessidades identificadas, estabelecemos os seguintes objetivos educacionais para o período:\n\n${text}\n\nAs metas serão acompanhadas sistematicamente, com possibilidade de ajustes conforme a evolução do aluno e as demandas observadas no processo de ensino-aprendizagem.`
      },
      adaptacoes: (text) => {
        return `Para garantir a acessibilidade curricular e a equidade no processo educativo, serão implementadas as seguintes adaptações metodológicas e curriculares:\n\n${text}\n\nEstas adaptações visam eliminar barreiras de aprendizagem, garantindo ao aluno condições adequadas para demonstrar seu conhecimento e desenvolver suas competências.`
      },
      recursos: (text) => {
        return `Para viabilizar as estratégias pedagógicas propostas, serão disponibilizados os seguintes recursos de apoio:\n\n${text}\n\nOs recursos serão implementados de forma gradual, conforme disponibilidade institucional, priorizando aqueles com maior impacto no desenvolvimento do aluno.`
      },
      avaliacao: (text) => {
        return `O acompanhamento do processo educativo será realizado através dos seguintes instrumentos e procedimentos:\n\n${text}\n\nO processo avaliativo será contínuo e formativo, permitindo ajustes nas estratégias sempre que necessário para garantir o alcance dos objetivos estabelecidos.`
      },
    }

    // Formata o texto do usuário
    let formattedInput = userInput.trim()
    formattedInput = formattedInput.charAt(0).toUpperCase() + formattedInput.slice(1)
    if (!formattedInput.endsWith('.') && !formattedInput.endsWith('!') && !formattedInput.endsWith('?')) {
      formattedInput += '.'
    }

    // Aplica a formalização baseada na pergunta atual
    const formalize = formalizations[questionId]
    if (formalize) {
      return formalize(formattedInput)
    }

    return formattedInput
  }

  const handleSuggestionToggle = (suggestion: string) => {
    setSelectedSuggestions(prev => 
      prev.includes(suggestion)
        ? prev.filter(s => s !== suggestion)
        : [...prev, suggestion]
    )
  }

  const handleAddSuggestionsToInput = () => {
    const combinedText = selectedSuggestions.join(' ')
    setInputValue(prev => prev ? `${prev} ${combinedText}` : combinedText)
    setSelectedSuggestions([])
  }

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true)
    setIsProcessing(true)

    setTimeout(() => {
      // Atualiza a seção correta do documento PEI
      const questionData = aiQuestions[currentStep]
      
      // Processa o texto com formalização da IA
      const processedText = formalizeWithAI(userMessage, questionData.id)
      
      setPeiDocument(prev => {
        const section = questionData.section as keyof PEIDocument
        const existingContent = prev[section] || ''
        return {
          ...prev,
          [section]: existingContent 
            ? `${existingContent}\n\n${processedText}`
            : processedText
        }
      })

      setIsProcessing(false)

      // Gera resposta da IA
      setTimeout(() => {
        let aiResponse = ''
        if (currentStep < aiQuestions.length - 1) {
          const nextQuestion = aiQuestions[currentStep + 1]
          aiResponse = `Excelente! Registrei as informações e o texto foi aprimorado com processamento de linguagem natural. O documento PEI está sendo atualizado em tempo real.\n\nAgora, ${nextQuestion.question}`
        } else {
          aiResponse = 'Perfeito! O Plano de Ensino Individualizado foi concluído com sucesso! Todas as seções foram preenchidas e o documento está pronto para exportação. Você pode revisar o documento à direita e baixá-lo em PDF ou DOCX.'
          setIsComplete(true)
          incrementRelatorios()
          updateAluno(alunoId, { 
            progresso: 100, 
            ultimoRelatorio: new Date().toISOString().split('T')[0] 
          })
        }

        const newAIMessage: ChatMessage = {
          id: Date.now().toString(),
          role: 'assistant',
          content: aiResponse,
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, newAIMessage])
        setCurrentStep((prev) => Math.min(prev + 1, aiQuestions.length))
        setIsTyping(false)
      }, 800)
    }, 1200)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setSelectedSuggestions([])
    simulateAIResponse(inputValue)
  }

  const handleExport = (format: 'pdf' | 'docx') => {
    if (format === 'pdf') {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      const pageHeight = doc.internal.pageSize.getHeight()
      const margin = 15
      const contentWidth = pageWidth - margin * 2
      let yPos = 15

      // Funcao helper para verificar e adicionar nova pagina
      const checkPageBreak = (height: number) => {
        if (yPos + height > pageHeight - 20) {
          doc.addPage()
          yPos = 15
          return true
        }
        return false
      }

      // Funcao helper para desenhar caixa com borda arredondada
      const drawRoundedBox = (x: number, y: number, w: number, h: number, r: number, fillColor?: [number, number, number], borderColor?: [number, number, number]) => {
        if (fillColor) {
          doc.setFillColor(...fillColor)
          doc.roundedRect(x, y, w, h, r, r, 'F')
        }
        if (borderColor) {
          doc.setDrawColor(...borderColor)
          doc.setLineWidth(0.3)
          doc.roundedRect(x, y, w, h, r, r, 'S')
        }
      }

      // ========== CABECALHO ==========
      // Fundo azul do cabecalho
      doc.setFillColor(30, 91, 168)
      doc.rect(0, 0, pageWidth, 40, 'F')
      
      // Texto SENAC
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(24)
      doc.setFont('helvetica', 'bold')
      doc.text('SENAC', pageWidth / 2, 18, { align: 'center' })
      
      // Subtitulo
      doc.setFontSize(14)
      doc.setFont('helvetica', 'normal')
      doc.text('Plano de Ensino Individualizado - PEI', pageWidth / 2, 28, { align: 'center' })
      
      // Local
      doc.setFontSize(10)
      doc.text('SENAC Acre', pageWidth / 2, 35, { align: 'center' })
      
      yPos = 50

      // ========== DADOS DO ALUNO ==========
      // Caixa cinza de fundo
      drawRoundedBox(margin, yPos, contentWidth, 35, 3, [248, 248, 248], [220, 220, 220])
      
      yPos += 5
      doc.setTextColor(30, 91, 168)
      doc.setFontSize(11)
      doc.setFont('helvetica', 'bold')
      doc.text('DADOS DO ALUNO', margin + 5, yPos + 4)
      
      yPos += 10
      doc.setTextColor(60, 60, 60)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      
      // Duas colunas de dados
      const col1X = margin + 5
      const col2X = pageWidth / 2 + 5
      
      doc.setFont('helvetica', 'bold')
      doc.text('Nome:', col1X, yPos)
      doc.setFont('helvetica', 'normal')
      doc.text(` ${aluno?.nome || ''}`, col1X + 15, yPos)
      
      doc.setFont('helvetica', 'bold')
      doc.text('Curso:', col2X, yPos)
      doc.setFont('helvetica', 'normal')
      doc.text(` ${aluno?.curso || ''}`, col2X + 15, yPos)
      
      yPos += 6
      doc.setFont('helvetica', 'bold')
      doc.text('Diagnóstico:', col1X, yPos)
      doc.setFont('helvetica', 'normal')
      doc.text(` ${aluno?.diagnostico || ''}`, col1X + 25, yPos)
      
      doc.setFont('helvetica', 'bold')
      doc.text('CID:', col2X, yPos)
      doc.setFont('helvetica', 'normal')
      doc.text(` ${aluno?.cid || ''}`, col2X + 10, yPos)
      
      yPos += 15

      // ========== SECOES DO PEI ==========
      const sections = [
        { title: '1. DIAGNÓSTICO INICIAL', content: peiDocument.diagnosticoInicial },
        { title: '2. METAS E OBJETIVOS PARA O CURSO TÉCNICO', content: peiDocument.metasObjetivos },
        { title: '3. ADAPTAÇÕES CURRICULARES E METODOLÓGICAS', content: peiDocument.adaptacoesCurriculares },
        { title: '4. RECURSOS NECESSÁRIOS', content: peiDocument.recursosNecessarios },
        { title: '5. AVALIAÇÃO E ACOMPANHAMENTO', content: peiDocument.avaliacaoAcompanhamento },
      ]

      sections.forEach(section => {
        // Estima altura necessaria para a secao
        doc.setFontSize(9)
        const contentText = section.content || 'Aguardando preenchimento pela entrevista...'
        const lines = doc.splitTextToSize(contentText, contentWidth - 14)
        const sectionHeight = 12 + (lines.length * 4) + 8
        
        checkPageBreak(sectionHeight)
        
        // Titulo da secao
        doc.setTextColor(50, 50, 50)
        doc.setFontSize(10)
        doc.setFont('helvetica', 'bold')
        doc.text(section.title, margin, yPos + 5)
        
        yPos += 8
        
        // Caixa de conteudo com borda colorida
        const boxHeight = (lines.length * 4) + 8
        if (section.content) {
          // Verde quando preenchido
          drawRoundedBox(margin, yPos, contentWidth, boxHeight, 2, [240, 253, 244], [187, 247, 208])
        } else {
          // Cinza quando vazio
          drawRoundedBox(margin, yPos, contentWidth, boxHeight, 2, [250, 250, 250], [229, 229, 229])
        }
        
        // Conteudo
        doc.setFontSize(9)
        doc.setFont('helvetica', 'normal')
        if (section.content) {
          doc.setTextColor(55, 65, 81)
        } else {
          doc.setTextColor(156, 163, 175)
          doc.setFont('helvetica', 'italic')
        }
        
        let textY = yPos + 5
        lines.forEach((line: string) => {
          doc.text(line, margin + 5, textY)
          textY += 4
        })
        
        yPos += boxHeight + 8
      })

      // ========== RODAPE ==========
      const totalPages = doc.internal.pages.length - 1
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i)
        
        // Linha separadora
        doc.setDrawColor(200, 200, 200)
        doc.setLineWidth(0.2)
        doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15)
        
        // Texto do rodape
        doc.setFontSize(8)
        doc.setTextColor(128, 128, 128)
        doc.setFont('helvetica', 'normal')
        doc.text('Documento gerado automaticamente pelo Sistema PEI - SENAC Acre', pageWidth / 2, pageHeight - 10, { align: 'center' })
        doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, margin, pageHeight - 10)
        doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' })
      }

      doc.save(`relatorio-pei-${aluno?.nome.toLowerCase().replace(/\s+/g, '-')}.pdf`)
    } else {
      // Exportar como TXT formatado (simulando DOCX)
      const content = `
PLANO DE ENSINO INDIVIDUALIZADO - PEI
SENAC Acre
=====================================

DADOS DO ALUNO
--------------
Nome: ${aluno?.nome}
Curso: ${aluno?.curso}
Diagnóstico: ${aluno?.diagnostico}
CID: ${aluno?.cid}
Turma: ${aluno?.turma}
Turno: ${aluno?.turno}

1. DIAGNÓSTICO INICIAL
----------------------
${peiDocument.diagnosticoInicial || 'Não preenchido'}

2. METAS E OBJETIVOS
--------------------
${peiDocument.metasObjetivos || 'Não preenchido'}

3. ADAPTAÇÕES CURRICULARES
--------------------------
${peiDocument.adaptacoesCurriculares || 'Não preenchido'}

4. RECURSOS NECESSÁRIOS
-----------------------
${peiDocument.recursosNecessarios || 'Não preenchido'}

5. AVALIAÇÃO E ACOMPANHAMENTO
-----------------------------
${peiDocument.avaliacaoAcompanhamento || 'Não preenchido'}

=====================================
Documento gerado pelo Sistema PEI - SENAC Acre
Data: ${new Date().toLocaleDateString('pt-BR')}
      `.trim()

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `relatorio-pei-${aluno?.nome.toLowerCase().replace(/\s+/g, '-')}.txt`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }
  }

  const progress = Math.round((currentStep / aiQuestions.length) * 100)
  const currentQuestion = aiQuestions[currentStep]

  return (
    <div className="flex h-[calc(100vh-7rem)] gap-6">
      {/* Left Column - Chat */}
      <div className="flex w-1/2 flex-col rounded-xl border border-border bg-card shadow-sm">
        {/* Chat Header */}
        <div className="border-b border-border bg-primary/5 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">ENTREVISTA PEI</h2>
              <p className="text-sm text-muted-foreground">Assistente de IA para elaboração do plano</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{aluno?.nome}</p>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-secondary transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{progress}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  message.role === 'assistant' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {message.role === 'assistant' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === 'assistant'
                    ? 'bg-muted text-foreground'
                    : 'bg-primary text-primary-foreground'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                {isClient && (
                  <p className={`mt-1 text-xs ${message.role === 'assistant' ? 'text-muted-foreground' : 'text-primary-foreground/70'}`}>
                    {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-2xl bg-muted px-4 py-3">
                {isProcessing ? (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Wand2 className="h-4 w-4 animate-pulse" />
                    Processando com PLN...
                  </div>
                ) : (
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* AI Suggestions */}
        {currentStep < aiQuestions.length && currentQuestion && (
          <div className="border-t border-border px-4 py-3 max-h-48 overflow-y-auto">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Sparkles className="h-3 w-3" />
                Sugestões da IA - Selecione uma ou mais:
              </div>
              {selectedSuggestions.length > 0 && (
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={handleAddSuggestionsToInput}
                  className="h-6 text-xs"
                >
                  <ChevronRight className="mr-1 h-3 w-3" />
                  Adicionar ao texto
                </Button>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {currentQuestion.suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionToggle(suggestion)}
                  className={`flex items-start gap-2 rounded-lg border p-2.5 text-left text-xs transition-all ${
                    selectedSuggestions.includes(suggestion)
                      ? 'border-secondary bg-secondary/10 text-foreground'
                      : 'border-border bg-background text-foreground hover:bg-muted'
                  }`}
                >
                  <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    selectedSuggestions.includes(suggestion)
                      ? 'border-secondary bg-secondary text-white'
                      : 'border-muted-foreground/30'
                  }`}>
                    {selectedSuggestions.includes(suggestion) && <Check className="h-3 w-3" />}
                  </div>
                  <span className="leading-relaxed">{suggestion}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="mb-2 text-xs text-muted-foreground">
            Selecione sugestões acima e/ou adicione suas próprias observações:
          </div>
          <div className="flex gap-3">
            <Textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
              placeholder="Digite ou complemente sua resposta..."
              className="min-h-[60px] flex-1 resize-none"
              disabled={isComplete}
            />
            <Button 
              onClick={handleSendMessage} 
              className="bg-primary hover:bg-primary/90 self-end"
              disabled={!inputValue.trim() || isComplete}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Column - PEI Document Preview */}
      <div className="flex w-1/2 flex-col rounded-xl border border-border bg-card shadow-sm">
        {/* Document Header */}
        <div className="flex items-center justify-between border-b border-border bg-primary/5 px-6 py-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">VISUALIZAÇÃO DO PEI</h2>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => handleExport('pdf')} 
              variant="outline" 
              size="sm"
              disabled={!isComplete}
            >
              <Download className="mr-2 h-4 w-4" />
              Baixar PDF
            </Button>
            <Button 
              onClick={() => handleExport('docx')} 
              variant="outline" 
              size="sm"
              disabled={!isComplete}
            >
              <Download className="mr-2 h-4 w-4" />
              Baixar TXT
            </Button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-y-auto bg-muted/30 p-6">
          <div className="mx-auto max-w-[650px] rounded-lg bg-white p-8 shadow-lg">
            {/* Document Header */}
            <div className="mb-6 flex flex-col items-center border-b border-gray-200 pb-6">
              <Image
                src="/senac-logo.webp"
                alt="SENAC Logo"
                width={150}
                height={60}
                className="mb-4 object-contain"
              />
              <h1 className="text-center text-xl font-bold text-gray-800">
                Plano de Ensino Individualizado - PEI
              </h1>
              <p className="mt-1 text-center text-sm text-gray-600">SENAC Acre</p>
            </div>

            {/* Student Info */}
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <h3 className="mb-3 text-sm font-semibold uppercase text-gray-700">Dados do Aluno</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p>
                  <span className="font-medium text-gray-600">Nome:</span>{' '}
                  <span className="text-gray-800">{aluno?.nome}</span>
                </p>
                <p>
                  <span className="font-medium text-gray-600">Curso:</span>{' '}
                  <span className="text-gray-800">{aluno?.curso}</span>
                </p>
                <p>
                  <span className="font-medium text-gray-600">Diagnóstico:</span>{' '}
                  <span className="text-gray-800">{aluno?.diagnostico}</span>
                </p>
                <p>
                  <span className="font-medium text-gray-600">CID:</span>{' '}
                  <span className="text-gray-800">{aluno?.cid}</span>
                </p>
              </div>
            </div>

            {/* PEI Sections */}
            <div className="space-y-5">
              <DocumentSection
                number="1"
                title="DIAGNÓSTICO INICIAL"
                content={peiDocument.diagnosticoInicial}
                isActive={currentStep <= 1}
              />
              <DocumentSection
                number="2"
                title="METAS E OBJETIVOS PARA O CURSO TÉCNICO"
                content={peiDocument.metasObjetivos}
                isActive={currentStep === 2}
              />
              <DocumentSection
                number="3"
                title="ADAPTAÇÕES CURRICULARES E METODOLÓGICAS"
                content={peiDocument.adaptacoesCurriculares}
                isActive={currentStep === 3}
              />
              <DocumentSection
                number="4"
                title="RECURSOS NECESSÁRIOS"
                content={peiDocument.recursosNecessarios}
                isActive={currentStep === 4}
              />
              <DocumentSection
                number="5"
                title="AVALIAÇÃO E ACOMPANHAMENTO"
                content={peiDocument.avaliacaoAcompanhamento}
                isActive={currentStep === 5}
              />
            </div>

            {/* Footer */}
            <div className="mt-8 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
              <p>Documento gerado automaticamente pelo Sistema PEI - SENAC Acre</p>
              <p>Data: {new Date().toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DocumentSection({
  number,
  title,
  content,
  isActive,
}: {
  number: string
  title: string
  content: string
  isActive?: boolean
}) {
  return (
    <div className={`transition-all ${isActive ? 'ring-2 ring-secondary ring-offset-2 rounded-lg' : ''}`}>
      <h3 className="mb-2 text-sm font-semibold text-gray-800">
        {number}. {title}
      </h3>
      <div className={`rounded-md border p-3 text-sm leading-relaxed ${
        content 
          ? 'border-green-200 bg-green-50 text-gray-700' 
          : 'border-gray-100 bg-gray-50 text-gray-400'
      }`}>
        {content ? (
          <p className="whitespace-pre-line">{content}</p>
        ) : (
          <p className="italic">Aguardando preenchimento pela entrevista...</p>
        )}
      </div>
    </div>
  )
}
