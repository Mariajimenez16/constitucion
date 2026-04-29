'use client'
// components/layout/Sidebar.tsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import type { AppSession } from '@/types'

const studentNav = [
  { href: '/dashboard',  icon: '🏠', label: 'Inicio' },
  { href: '/modulos',    icon: '📚', label: 'Módulos' },
  { href: '/entregas',   icon: '📤', label: 'Mis entregas' },
  { href: '/foro',       icon: '💬', label: 'Foro' },
  { href: '/progreso',   icon: '📊', label: 'Mi progreso' },
]

const teacherNav = [
  { href: '/dashboard',         icon: '🏠', label: 'Panel general' },
  { href: '/modulos',           icon: '📚', label: 'Módulos' },
  { href: '/admin/entregas',    icon: '📥', label: 'Entregas' },
  { href: '/admin/estudiantes', icon: '👩‍🎓', label: 'Estudiantes' },
]

export function Sidebar({ progress = 0 }: { progress?: number }) {
  const pathname   = usePathname()
  const { data }   = useSession()
  const session    = data as AppSession | null
  const isTeacher  = session?.user?.role === 'teacher'
  const nav        = isTeacher ? teacherNav : studentNav
  const initials   = session?.user?.name?.split(' ').map(w => w[0]).join('').slice(0,2) ?? '?'

  return (
    <aside className="w-60 min-w-[240px] flex flex-col overflow-y-auto"
      style={{ background: 'linear-gradient(160deg,#2d1b69 0%,#7c5cbf 100%)' }}>

      {/* Logo */}
      <div className="p-5 pb-4 border-b border-white/10">
        <div className="text-3xl mb-1">⚖️</div>
        <h1 className="text-white text-xs font-semibold leading-snug">Viaje por tus Derechos</h1>
        <p className="text-white/50 text-[10px] mt-0.5">Constitución de Colombia</p>
      </div>

      {/* Usuario */}
      <div className="mx-3 my-3 bg-white/10 rounded-xl p-3 flex items-center gap-2.5">
        {session?.user?.image ? (
          <img src={session.user.image} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
        ) : (
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#e87dac,#f5a623)' }}>
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-white text-xs font-medium truncate">{session?.user?.name}</p>
          <p className="text-white/50 text-[10px]">{isTeacher ? 'Docente' : 'Estudiante'}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="px-0 flex-1">
        <p className="text-white/40 text-[10px] font-semibold uppercase tracking-widest px-5 py-2">
          Navegación
        </p>
        {nav.map(item => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-2.5 px-5 py-2.5 text-[13px] transition-all duration-150
                border-l-[3px] ${active
                  ? 'bg-white/15 text-white border-brand-pink font-medium'
                  : 'text-white/70 border-transparent hover:bg-white/10 hover:text-white'}`}>
              <span className="text-base w-5 text-center">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Progreso (solo estudiante) */}
      {!isTeacher && (
        <div className="mx-3 mb-3 bg-white/8 rounded-xl p-3">
          <p className="text-white/60 text-[10px] mb-1.5">Progreso del curso</p>
          <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#e87dac,#f5a623)' }} />
          </div>
          <p className="text-white text-sm font-semibold mt-1">{progress}%</p>
        </div>
      )}

      {/* Cerrar sesión */}
      <div className="border-t border-white/10 pb-2">
        <button onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center gap-2.5 w-full px-5 py-2.5 text-[13px]
                     text-white/60 hover:text-white hover:bg-white/10 transition-all">
          <span className="text-base w-5 text-center">🚪</span>Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
