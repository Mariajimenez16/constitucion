'use client'
// app/login/page.tsx
import { useState, useEffect } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import toast from 'react-hot-toast'

type Step = 'role' | 'email'
type Role = 'student' | 'teacher'

const TEACHER_EMAILS = (process.env.NEXT_PUBLIC_TEACHER_EMAILS || 'diego@profe.edu.co,alexa@admin.edu.co')
  .split(',').map(e => e.trim().toLowerCase())

const MODULE_COLORS = ['#7c5cbf','#e87dac','#4db8a0','#5b8dee','#f5a623','#f07070','#a05cc0']

export default function LoginPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [step, setStep]   = useState<Step>('role')
  const [role, setRole]   = useState<Role>('student')
  const [loading, setLoading] = useState(false)

  // Si ya hay sesión, redirige
  useEffect(() => {
    if (status === 'authenticated') router.replace('/dashboard')
  }, [status, router])

  async function handleGoogleLogin() {
    setLoading(true)
    try {
      await signIn('google', { callbackUrl: '/dashboard' })
    } catch {
      toast.error('Error al iniciar sesión con Google')
      setLoading(false)
    }
  }

  if (status === 'loading') return <LoadingScreen />

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg,#2d1b69 0%,#7c5cbf 50%,#e87dac 100%)' }}>

      {/* Fondo decorativo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {MODULE_COLORS.map((c, i) => (
          <div key={i} className="absolute rounded-full opacity-10"
            style={{ background: c, width: `${80+i*30}px`, height: `${80+i*30}px`,
              top: `${10+i*12}%`, left: `${5+i*13}%`, filter: 'blur(40px)' }} />
        ))}
      </div>

      <div className="relative bg-white rounded-3xl p-10 w-full max-w-md shadow-modal animate-fade-in">
        {step === 'role' ? (
          <RoleStep onSelect={(r) => { setRole(r); setStep('email') }} />
        ) : (
          <EmailStep
            role={role}
            teacherEmails={TEACHER_EMAILS}
            onBack={() => setStep('role')}
            onGoogleLogin={handleGoogleLogin}
            loading={loading}
          />
        )}
      </div>
    </div>
  )
}

// ─── Paso 1: Elegir rol ───────────────────────────────────
function RoleStep({ onSelect }: { onSelect: (r: Role) => void }) {
  return (
    <div className="text-center">
      <div className="text-6xl mb-4">⚖️</div>
      <h1 className="text-xl font-bold text-brand-dark mb-1">
        ¡Bienvenida al viaje<br />por tus derechos!
      </h1>
      <p className="text-xs text-brand-muted mb-6">
        Constitución Política de Colombia · Ley 107 de 1994
      </p>
      <p className="text-sm text-brand-muted mb-4">¿Cómo vas a ingresar?</p>
      <div className="grid grid-cols-2 gap-3">
        {([
          { role: 'student' as Role, emoji: '👩‍🎓', title: 'Estudiante', desc: 'Accede con tu correo' },
          { role: 'teacher' as Role, emoji: '👩‍🏫', title: 'Docente',    desc: 'Correos autorizados' },
        ]).map(opt => (
          <button key={opt.role} onClick={() => onSelect(opt.role)}
            className="border-2 border-brand-purple/15 rounded-2xl p-5 text-center
                       hover:border-brand-purple hover:bg-brand-purple-light
                       transition-all duration-200 cursor-pointer hover:-translate-y-0.5">
            <div className="text-3xl mb-2">{opt.emoji}</div>
            <div className="font-semibold text-sm text-brand-dark">{opt.title}</div>
            <div className="text-xs text-brand-muted mt-1">{opt.desc}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Paso 2: Ingresar con Google ─────────────────────────
function EmailStep({ role, teacherEmails, onBack, onGoogleLogin, loading }:
  { role: Role; teacherEmails: string[]; onBack: () => void; onGoogleLogin: () => void; loading: boolean }) {

  const isTeacher = role === 'teacher'

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <button onClick={onBack}
          className="text-brand-purple font-medium text-lg hover:opacity-70 transition-opacity">
          ←
        </button>
        <span className="text-xs font-medium px-3 py-1 rounded-full bg-brand-purple-light text-brand-purple">
          {isTeacher ? '👩‍🏫 Docente' : '👩‍🎓 Estudiante'}
        </span>
      </div>

      <h2 className="text-lg font-semibold text-brand-dark mb-1">
        {isTeacher ? 'Acceso docente' : 'Acceso estudiante'}
      </h2>
      <p className="text-xs text-brand-muted mb-6">
        {isTeacher
          ? 'Solo correos autorizados tendrán rol de docente. Los demás serán redirigidos como estudiantes.'
          : 'Ingresa con tu cuenta de Google para acceder al curso.'}
      </p>

      <button onClick={onGoogleLogin} disabled={loading}
        className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl
                   border-2 border-brand-purple/15 hover:border-brand-purple
                   hover:bg-brand-purple-light transition-all duration-200
                   text-sm font-medium text-brand-dark disabled:opacity-60 mb-4">
        {loading ? (
          <div className="w-4 h-4 border-2 border-brand-purple/30 border-t-brand-purple rounded-full animate-spin" />
        ) : (
          <GoogleIcon />
        )}
        {loading ? 'Conectando...' : 'Continuar con Google'}
      </button>

      {isTeacher && (
        <div className="bg-brand-purple-light rounded-xl p-4 text-xs text-brand-muted">
          <p className="font-semibold text-brand-dark mb-2">🔒 Correos con acceso docente:</p>
          {teacherEmails.map(e => (
            <p key={e} className="text-brand-purple font-medium">· {e}</p>
          ))}
          <p className="mt-2 text-xs">Cualquier otro correo accederá como estudiante.</p>
        </div>
      )}
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg,#2d1b69,#7c5cbf,#e87dac)' }}>
      <div className="text-center text-white">
        <div className="text-5xl mb-4 animate-bounce">⚖️</div>
        <p className="text-sm opacity-75">Cargando sesión...</p>
      </div>
    </div>
  )
}
