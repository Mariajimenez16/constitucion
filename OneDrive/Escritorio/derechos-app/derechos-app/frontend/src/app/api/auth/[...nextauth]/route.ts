// app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import type { Role } from '@/types'

// ✅ Correos con acceso de docente (en producción usa DB o variable de entorno)
const TEACHER_EMAILS = (process.env.NEXT_PUBLIC_TEACHER_EMAILS || '')
  .split(',')
  .map(e => e.trim().toLowerCase())

function getRoleFromEmail(email: string): Role {
  return TEACHER_EMAILS.includes(email.toLowerCase()) ? 'teacher' : 'student'
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    // 1. Siempre permitir el login — el rol se asigna después
    async signIn({ user }) {
      return !!user.email
    },

    // 2. Agrega el rol al JWT
    async jwt({ token, user, account }) {
      if (account && user) {
        token.role = getRoleFromEmail(user.email!)
        token.id   = user.id
      }
      return token
    },

    // 3. Expone el rol en la sesión del cliente
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role as Role
        ;(session.user as any).id  = token.id as string
      }
      return session
    },

    // 4. Redirige según rol después del login
    async redirect({ url, baseUrl }) {
      if (url.startsWith(baseUrl)) return url
      return `${baseUrl}/dashboard`
    },
  },

  pages: {
    signIn:  '/login',
    error:   '/login',
  },

  session: {
    strategy: 'jwt',
    maxAge:   30 * 24 * 60 * 60, // 30 días
  },

  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
