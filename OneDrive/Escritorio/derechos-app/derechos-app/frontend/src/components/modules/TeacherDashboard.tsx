'use client'
// components/modules/TeacherDashboard.tsx
import Link from 'next/link'
import type { AppSession } from '@/types'

const STUDENTS = [
  { id:1, name:'María Fernanda Ríos', initials:'MF', color:'#7c5cbf', progress:85, subs:5 },
  { id:2, name:'Valentina Castro',    initials:'VC', color:'#e87dac', progress:71, subs:3 },
  { id:3, name:'Juliana Morales',     initials:'JM', color:'#4db8a0', progress:57, subs:4 },
  { id:4, name:'Daniela Suárez',      initials:'DS', color:'#5b8dee', progress:42, subs:2 },
  { id:5, name:'Camila Herrera',      initials:'CH', color:'#f5a623', progress:100,subs:7 },
  { id:6, name:'Luisa Ramírez',       initials:'LR', color:'#f07070', progress:28, subs:1 },
  { id:7, name:'Sofía Mendoza',       initials:'SM', color:'#a05cc0', progress:14, subs:0 },
]
const RECENT_SUBS = [
  { student:'María Fernanda Ríos', initials:'MF', color:'#7c5cbf', module:'Módulo 2', file:'derechos_maria.pptx', status:'graded',   grade:4.8 },
  { student:'Valentina Castro',    initials:'VC', color:'#e87dac', module:'Módulo 1', file:'manual_valentina.docx',status:'graded',   grade:4.0 },
  { student:'Camila Herrera',      initials:'CH', color:'#f5a623', module:'Módulo 7', file:'proyecto_final.mp4',   status:'pending',  grade:null},
  { student:'Daniela Suárez',      initials:'DS', color:'#5b8dee', module:'Módulo 2', file:'tutela_daniela.pdf',   status:'pending',  grade:null},
]

export function TeacherDashboard({ session }: { session: AppSession }) {
  const pending = RECENT_SUBS.filter(s => s.status === 'pending').length
  const avgGrade = (RECENT_SUBS.filter(s=>s.grade).reduce((a,b)=>a+(b.grade??0),0) / RECENT_SUBS.filter(s=>s.grade).length).toFixed(1)

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-2xl p-6 text-white mb-6"
        style={{ background:'linear-gradient(120deg,#2d1b69,#7c5cbf)' }}>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl opacity-20">👩‍🏫</div>
        <h2 className="text-xl font-semibold mb-1">Panel docente</h2>
        <p className="text-sm opacity-85">
          {pending > 0 ? `Tienes ${pending} entregas pendientes de revisión.` : '¡Todo al día! Sin entregas pendientes.'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { icon:'👩‍🎓', val: STUDENTS.length, lbl:'Estudiantes activas', bg:'bg-brand-purple-light' },
          { icon:'📥', val: pending,          lbl:'Entregas pendientes', bg:'bg-brand-amber-light' },
          { icon:'⭐', val: avgGrade,         lbl:'Promedio general',    bg:'bg-brand-teal-light' },
        ].map((s,i) => (
          <div key={i} className="card p-4 flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center text-xl flex-shrink-0`}>{s.icon}</div>
            <div>
              <div className="text-xl font-semibold text-brand-dark">{s.val}</div>
              <div className="text-[11px] text-brand-muted">{s.lbl}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Progreso estudiantes */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-brand-dark">📊 Progreso por estudiante</h3>
        <Link href="/admin/estudiantes" className="text-xs text-brand-purple font-medium hover:underline">Ver todas →</Link>
      </div>
      <div className="card overflow-hidden mb-6">
        {STUDENTS.map((st, i) => (
          <div key={st.id}
            className={`flex items-center gap-3 px-4 py-3 ${i < STUDENTS.length-1 ? 'border-b border-brand-purple/5' : ''}`}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold text-white flex-shrink-0"
              style={{ background: st.color }}>{st.initials}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-dark truncate">{st.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width:`${st.progress}%`, background:'linear-gradient(90deg,#7c5cbf,#e87dac)' }} />
                </div>
                <span className="text-[10px] text-brand-muted">{st.progress}%</span>
              </div>
            </div>
            <span className="text-[11px] text-brand-muted">{st.subs}/7</span>
          </div>
        ))}
      </div>

      {/* Entregas recientes */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-brand-dark">📥 Entregas recientes</h3>
        <Link href="/admin/entregas" className="text-xs text-brand-purple font-medium hover:underline">Ver todas →</Link>
      </div>
      <div className="card overflow-hidden">
        <div className="grid grid-cols-[2fr_2fr_1fr_1fr] gap-3 px-4 py-2 bg-brand-purple-light text-[11px] font-semibold text-brand-muted uppercase tracking-wide">
          <span>Estudiante</span><span>Módulo / Archivo</span><span>Estado</span><span>Nota</span>
        </div>
        {RECENT_SUBS.map((s, i) => (
          <Link key={i} href="/admin/entregas"
            className={`grid grid-cols-[2fr_2fr_1fr_1fr] gap-3 px-4 py-3 items-center text-sm
                        hover:bg-brand-bg transition-colors
                        ${i < RECENT_SUBS.length-1 ? 'border-b border-brand-purple/5' : ''}`}>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0"
                style={{ background: s.color }}>{s.initials}</div>
              <span className="text-xs font-medium text-brand-dark truncate">{s.student}</span>
            </div>
            <span className="text-xs text-brand-muted truncate">{s.module} · {s.file}</span>
            <span className={s.status==='graded' ? 'badge-graded' : 'badge-pending'}>
              {s.status==='graded' ? 'Calificado' : 'Pendiente'}
            </span>
            <span className="text-xs font-medium">{s.grade ? `⭐ ${s.grade}` : '—'}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
