import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'
import { useAuth } from './context/Auth'
import { User, Role } from './data/seed'

type NewUser = { name: string; email: string; password: string; role: Role; city: string }
type Patch = Partial<{ name: string; email: string; role: Role; city: string; active: boolean }>

export function useAdminUsers() {
  const { token } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState(false)

  const reload = useCallback(async () => {
    try {
      setUsers(await api<User[]>('/users', { token }))
      setError(false)
    } catch {
      setError(true)
    }
  }, [token])

  useEffect(() => { reload() }, [reload])

  const run = async (fn: () => Promise<unknown>): Promise<string | null> => {
    try {
      await fn()
      await reload()
      return null
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) return 'dup'
      if (e instanceof ApiError && e.status === 400) return 'self'
      return 'error'
    }
  }

  return {
    users,
    error,
    create: (b: NewUser) => run(() => api('/users', { method: 'POST', token, body: b })),
    update: (id: string, b: Patch) => run(() => api(`/users/${id}`, { method: 'PATCH', token, body: b })),
    remove: (id: string) => run(() => api(`/users/${id}`, { method: 'DELETE', token })),
    decide: (id: string, approve: boolean) =>
      run(() => api(`/users/${id}/${approve ? 'approve' : 'reject'}`, { method: 'POST', token })),
  }
}