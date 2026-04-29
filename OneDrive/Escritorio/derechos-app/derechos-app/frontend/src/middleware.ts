// middleware.ts (raíz del proyecto frontend)
import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token    = req.nextauth.token
    const pathname = req.nextUrl.pathname
    const role     = (token as any)?.role as string | undefined

    // Rutas exclusivas de docente
    const teacherRoutes = ['/admin', '/admin/modulos', '/admin/estudiantes']
    const isTeacherRoute = teacherRoutes.some(r => pathname.startsWith(r))

    if (isTeacherRoute && role !== 'teacher') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      // Requiere token válido para todas las rutas protegidas
      authorized: ({ token }) => !!token,
    },
  }
)

// Proteger estas rutas (login y api/auth quedan públicos)
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/modulos/:path*',
    '/entregas/:path*',
    '/foro/:path*',
    '/progreso/:path*',
    '/admin/:path*',
  ],
}
