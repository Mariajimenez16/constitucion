'use client'
// components/modules/StudentDashboard.tsx
import Link from 'next/link'
import type { AppSession, Module } from '@/types'

const MODULE_COLORS = [
  { bg: 'from-purple-100 to-purple-50',   accent: '#7c5cbf' },
  { bg: 'from-pink-100 to-pink-50',       accent: '#e87dac' },
  { bg: 'from-teal-100 to-teal-50',       accent: '#4db8a0' },
  { bg: 'from-blue-100 to-blue-50',       accent: '#5b8dee' },
  { bg: 'from-amber-100 to-amber-50',     accent: '#f5a623' },
  { bg: 'from-red-100 to-red-50',         accent: '#f07070' },
  { bg: 'from-purple-100 to-fuchsia-50',  accent: '#a05cc0' },
]

// Datos demo — en producción vendrían del backend via API
const DEMO_MODULES = [
  { id:1, title:'Fundamentos de la Constitución', subtitle:'¿Qué es y por qué importa?', dueDate:'15 May 2025', progress:100, status:'graded',   grade:4.5, colorIndex:0 },
  { id:2, title:'Derechos Fundamentales',          subtitle:'Tus derechos más preciados',  dueDate:'22 May 2025', progress:100, status:'graded',   grade:4.8, colorIndex:1 },
  { id:3, title:'Derechos Económicos y Sociales',  subtitle:'DESC: más que palabras',       dueDate:'29 May 2025', progress:100, status:'reviewed', grade:null,colorIndex:2 },
  { id:4, title:'Mecanismos de Participación',     subtitle:'Tu voz tiene poder',           dueDate:'5 Jun 2025',  progress:40,  status:'pending',  grade:null,colorIndex:3 },
  { id:5, title:'Rama Judicial',                   subtitle:'Conoce quién te protege',      dueDate:'12 Jun 2025', progress:0,   status:'pending',  grade:null,colorIndex:4 },
  { id:6, title:'Diversidad, Género e Igualdad',  subtitle:'Todas las voces importan',     dueDate:'19 Jun 2025', progress:0,   status:'pending',  grade:null,colorIndex:5 },
  { id:7, title:'Constitución Viva',               subtitle:'Yo soy constitución',          dueDate:'30 Jun 2025', progress:0,   status:'pending',  grade:null,colorIndex:6 },
]

export function StudentDashboard({ session }: { session: AppSession }) {
  const firstName = session.user.name?.split(' ')[0] ?? 'Estudiante'
  const completed = DEMO_MODULES.filter(m => m.progress === 100).length
  const graded    = DEMO_MODULES.filter(m => m.grade)
  const avg       = graded.length ? (graded.reduce((a,b) => a + (b.grade??0), 0) / graded.length).toFixed(1) : '—'
  const overallProgress = Math.round((completed / DEMO_MODULES.length) * 100)

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* Banner bienvenida */}
      <div className="relative overflow-hidden rounded-2xl p-6 text-white mb-6"
        style={{ background:'linear-gradient(120deg,#7c5cbf,#e87dac)' }}>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl opacity-20">⚖️</div>
        <h2 className="text-xl font-semibold mb-1">¡Hola, {firstName}! 🌟</h2>
        <p className="text-sm opacity-85">Continúa tu viaje por la Constitución.</p>
        <div className="mt-4">
          <p className="text-xs opacity-70 mb-1">Progreso general del curso — {overallProgress}%</p>
          <div className="h-2 rounded-full bg-white/30">
            <div className="h-full rounded-full bg-white/90 transition-all duration-700"
              style={{ width:`${overallProgress}%` }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { icon:'📚', val:`${completed}/7`, lbl:'Módulos completados' },
          { icon:'📤', val: completed,       lbl:'Entregas realizadas' },
          { icon:'⭐', val: avg,             lbl:'Promedio actual' },
          { icon:'💬', val: 8,              lbl:'Participaciones' },
        ].map((s,i) => (
          <div key={i} className="card p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-xl font-semibold text-brand-dark">{s.val}</div>
            <div className="text-[11px] text-brand-muted">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Módulos */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-brand-dark">📦 Módulos del curso</h3>
        <Link href="/modulos" className="text-xs text-brand-purple font-medium hover:underline">
          Ver todos →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {DEMO_MODULES.map(m => <ModuleCard key={m.id} module={m} />)}
      </div>
    </div>
  )
}

function ModuleCard({ module: m }: { module: typeof DEMO_MODULES[0] }) {
  const c = MODULE_COLORS[m.colorIndex]
  const statusLabel = m.grade ? 'Calificado' : m.status === 'reviewed' ? 'Revisado' : m.progress===100 ? 'Entregado' : 'Pendiente'
  const statusClass = m.grade ? 'badge-graded' : m.status==='reviewed' ? 'badge-done' : 'badge-pending'

  return (
    <Link href={`/modulos/${m.id}`}
      className="card overflow-hidden hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 block">
      <div className={`p-4 bg-gradient-to-br ${c.bg} relative`}>
        <p className="text-[10px] font-semibold uppercase tracking-wide opacity-60">Módulo {m.id}</p>
        <h4 className="text-[13px] font-semibold text-brand-dark mt-0.5 leading-snug pr-16">{m.title}</h4>
        <span className={`absolute top-3 right-3 ${statusClass}`}>{statusLabel}</span>
      </div>
      <div className="px-4 py-2">
        <p className="text-[11px] text-brand-muted">{m.subtitle}</p>
      </div>
      <div className="px-4 pb-3 flex items-center justify-between border-t border-brand-purple/5 pt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-16 h-1 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full transition-all"
              style={{ width:`${m.progress}%`, background: c.accent }} />
          </div>
          <span className="text-[10px] text-brand-muted">{m.progress}%</span>
        </div>
        <span className="text-[10px] text-brand-muted">🗓 {m.dueDate}</span>
      </div>
    </Link>
  )
}
