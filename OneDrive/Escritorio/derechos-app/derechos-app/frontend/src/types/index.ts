// ============================================
// types/index.ts — Tipos globales del proyecto
// ============================================

export type Role = 'student' | 'teacher'

export interface User {
  id: string
  email: string
  name: string
  image?: string
  role: Role
  createdAt: string
}

export interface Module {
  id: number
  title: string
  subtitle: string
  content: string
  evidence: string
  activity: string
  forumQuestion: string
  dueDate: string
  order: number
  colorIndex: number
  createdAt: string
  updatedAt: string
}

export type SubmissionStatus = 'pending' | 'reviewed' | 'graded'

export interface Submission {
  id: string
  studentId: string
  moduleId: number
  fileUrl?: string
  fileName?: string
  linkUrl?: string
  status: SubmissionStatus
  grade?: number
  teacherComment?: string
  submittedAt: string
  gradedAt?: string
  student?: User
  module?: Module
}

export interface Comment {
  id: string
  userId: string
  moduleId: number
  parentId?: string
  content: string
  createdAt: string
  user?: User
  replies?: Comment[]
}

export interface Notification {
  id: string
  userId: string
  type: 'grade' | 'comment' | 'reminder' | 'forum'
  title: string
  body: string
  read: boolean
  createdAt: string
}

export interface StudentProgress {
  student: User
  totalModules: number
  completedModules: number
  pendingSubmissions: number
  averageGrade: number
  progressPercent: number
}

// NextAuth session extension
export interface AppSession {
  user: {
    id: string
    name: string
    email: string
    image: string
    role: Role
  }
  expires: string
}
