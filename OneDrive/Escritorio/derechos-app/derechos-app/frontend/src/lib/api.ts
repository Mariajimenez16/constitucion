// lib/api.ts — Cliente HTTP para el backend
import axios from 'axios'
import { getSession } from 'next-auth/react'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'

const api = axios.create({ baseURL: BASE_URL })

// Interceptor: agrega token de sesión automáticamente
api.interceptors.request.use(async (config) => {
  const session = await getSession()
  if (session) {
    config.headers.Authorization = `Bearer ${(session as any).accessToken ?? session.user?.email}`
  }
  return config
})

// ── Módulos ────────────────────────────────────────────
export const modulesApi = {
  getAll:    ()           => api.get('/modules'),
  getOne:    (id: number) => api.get(`/modules/${id}`),
  create:    (data: any)  => api.post('/modules', data),
  update:    (id: number, data: any) => api.put(`/modules/${id}`, data),
  delete:    (id: number) => api.delete(`/modules/${id}`),
}

// ── Entregas ───────────────────────────────────────────
export const submissionsApi = {
  getMySubmissions:    ()                     => api.get('/submissions/me'),
  getByModule:         (moduleId: number)     => api.get(`/submissions/module/${moduleId}`),
  getAllSubmissions:    ()                     => api.get('/submissions'),           // solo docente
  submit:              (data: FormData)        => api.post('/submissions', data, { headers:{'Content-Type':'multipart/form-data'} }),
  grade:               (id: string, data: any) => api.put(`/submissions/${id}/grade`, data),
  getUploadUrl:        (fileName: string, type: string) => api.post('/upload/presigned', { fileName, type }),
}

// ── Comentarios / Foro ────────────────────────────────
export const commentsApi = {
  getByModule: (moduleId: number)  => api.get(`/comments/module/${moduleId}`),
  create:      (data: any)          => api.post('/comments', data),
  delete:      (id: string)         => api.delete(`/comments/${id}`),
}

// ── Notificaciones ────────────────────────────────────
export const notificationsApi = {
  getAll:   ()           => api.get('/notifications'),
  markRead: (id: string) => api.put(`/notifications/${id}/read`),
  markAll:  ()           => api.put('/notifications/read-all'),
}

// ── Usuarios ──────────────────────────────────────────
export const usersApi = {
  getAll:    ()           => api.get('/users'),           // solo docente
  getProgress: ()         => api.get('/users/progress'),  // solo docente
  getMe:     ()           => api.get('/users/me'),
}

export default api
