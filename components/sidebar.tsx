'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  LogOut,
  User,
  Clock
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { mockAlunos } from '@/lib/mock-data'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Alunos', href: '/alunos', icon: Users },
  { name: 'Relatórios PEI', href: '/pei', icon: FileText },
]

export function Sidebar() {
  const pathname = usePathname()
  const recentAlunos = mockAlunos.slice(0, 3)

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-20 items-center justify-center border-b border-sidebar-border px-4">
          <Image 
            src="/senac-logo.webp" 
            alt="SENAC Logo" 
            width={120} 
            height={48}
            className="object-contain"
          />
        </div>

        {/* User Profile */}
        <div className="border-b border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-accent">
              <User className="h-5 w-5 text-sidebar-accent-foreground" />
            </div>
            <div className="flex-1 truncate">
              <p className="text-sm font-medium text-sidebar-foreground">Prof. Maria Santos</p>
              <p className="text-xs text-sidebar-foreground/70">Mediadora</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Recent Students */}
        <div className="border-t border-sidebar-border px-3 py-4">
          <div className="mb-3 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">
            <Clock className="h-3.5 w-3.5" />
            Alunos Recentes
          </div>
          <div className="space-y-1">
            {recentAlunos.map((aluno) => (
              <Link
                key={aluno.id}
                href={`/pei/${aluno.id}`}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sidebar-accent text-xs font-medium text-sidebar-accent-foreground">
                  {aluno.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div className="flex-1 truncate">
                  <p className="truncate text-sm text-sidebar-foreground/90">{aluno.nome}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="border-t border-sidebar-border p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
            <LogOut className="h-5 w-5" />
            Sair
          </button>
        </div>
      </div>
    </aside>
  )
}
