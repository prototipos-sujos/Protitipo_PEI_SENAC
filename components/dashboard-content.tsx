'use client'

import { useState, useEffect } from 'react'
import { Users, FileText, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAlunos } from '@/lib/alunos-context'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'

export function DashboardContent() {
  const { alunos, relatoriosGerados } = useAlunos()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const progressoMedio = alunos.length > 0 
    ? Math.round(alunos.reduce((acc, a) => acc + a.progresso, 0) / alunos.length) 
    : 0

  const stats = [
    {
      title: 'Total de Alunos',
      value: alunos.length.toString(),
      description: 'Alunos com PEI ativo',
      icon: Users,
      trend: '+12%',
      trendUp: true,
    },
    {
      title: 'Relatórios Gerados',
      value: relatoriosGerados.toString(),
      description: 'Este mês',
      icon: FileText,
      trend: '+8%',
      trendUp: true,
    },
    {
      title: 'Progresso Médio',
      value: `${progressoMedio}%`,
      description: 'Média geral dos alunos',
      icon: TrendingUp,
      trend: '+5%',
      trendUp: true,
    },
    {
      title: 'Pendentes',
      value: alunos.filter(a => a.progresso < 50).length.toString(),
      description: 'Aguardando atualização',
      icon: Clock,
      trend: '-2',
      trendUp: false,
    },
  ]

  const progressoData = alunos.map((aluno) => ({
    nome: aluno.nome.split(' ')[0],
    progresso: aluno.progresso,
  }))

  // Contagem dinâmica de diagnósticos
  const diagnosticoCounts: Record<string, number> = {}
  alunos.forEach(aluno => {
    const diagKey = aluno.diagnostico.includes('TEA') ? 'TEA' 
      : aluno.diagnostico.includes('TDAH') ? 'TDAH'
      : aluno.diagnostico.includes('Dislexia') ? 'Dislexia'
      : aluno.diagnostico.includes('Deficiência Intelectual') ? 'DI'
      : 'Outros'
    diagnosticoCounts[diagKey] = (diagnosticoCounts[diagKey] || 0) + 1
  })

  const diagnosticoData = [
    { name: 'TEA', value: diagnosticoCounts['TEA'] || 0, color: '#1e5ba8' },
    { name: 'TDAH', value: diagnosticoCounts['TDAH'] || 0, color: '#f5a623' },
    { name: 'Dislexia', value: diagnosticoCounts['Dislexia'] || 0, color: '#4a90d9' },
    { name: 'DI', value: diagnosticoCounts['DI'] || 0, color: '#fcd34d' },
    { name: 'Outros', value: diagnosticoCounts['Outros'] || 0, color: '#94a3b8' },
  ].filter(d => d.value > 0)

  const evolutionData = [
    { mes: 'Jan', relatorios: 12 },
    { mes: 'Fev', relatorios: 15 },
    { mes: 'Mar', relatorios: 18 },
    { mes: 'Abr', relatorios: relatoriosGerados },
  ]
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-border/50 bg-card shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="rounded-lg bg-primary/10 p-2">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs">
                {stat.trendUp ? (
                  <ArrowUpRight className="h-3 w-3 text-green-600" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-secondary" />
                )}
                <span className={stat.trendUp ? 'text-green-600' : 'text-secondary'}>
                  {stat.trend}
                </span>
                <span className="text-muted-foreground">{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Progress Chart */}
        <Card className="border-border/50 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">Progresso dos Alunos</CardTitle>
            <CardDescription>Porcentagem de conclusão do PEI por aluno</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressoData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis dataKey="nome" type="category" width={80} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value}%`, 'Progresso']}
                  />
                  <Bar dataKey="progresso" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Diagnostics Distribution */}
        <Card className="border-border/50 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">Distribuição por Diagnóstico</CardTitle>
            <CardDescription>Tipos de diagnósticos atendidos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diagnosticoData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {diagnosticoData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Evolution Chart */}
      <Card className="border-border/50 bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">Evolução de Relatórios</CardTitle>
          <CardDescription>Quantidade de relatórios gerados por mês</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={evolutionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="mes" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="relatorios" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--secondary))', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-border/50 bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">Atividade Recente</CardTitle>
          <CardDescription>Últimas atualizações de relatórios PEI</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alunos.slice(0, 4).map((aluno) => (
              <div key={aluno.id} className="flex items-center gap-4 rounded-lg border border-border/50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                  {aluno.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{aluno.nome}</p>
                  <p className="text-sm text-muted-foreground">{aluno.curso}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{aluno.progresso}%</p>
                  <p className="text-xs text-muted-foreground">
                    {aluno.ultimoRelatorio && isClient ? `Atualizado em ${new Date(aluno.ultimoRelatorio).toLocaleDateString('pt-BR')}` : 'Pendente'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
