// app/dashboard/page.tsx
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { StudentDashboard } from '@/components/modules/StudentDashboard'
import { TeacherDashboard } from '@/components/modules/TeacherDashboard'
import type { AppSession } from '@/types'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions) as AppSession
  const isTeacher = session?.user?.role === 'teacher'

  return isTeacher
    ? <TeacherDashboard session={session} />
    : <StudentDashboard session={session} />
}
