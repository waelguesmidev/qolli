import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useStore } from '../hooks'
import { api, ApiError } from '../api'
import { seedUsers, User, Role } from '../data/seed'

type NewUser = { name: string; email: string; password: string; role: Role; city: string; photo?: string }
type A = {
  user: User | null
  users: User[]
  setUsers: (u: User[]) => void
  loading: boolean
  token: string | null
  login: (email: string, password: string) => Promise<string | null>
  register: (u: NewUser) => Promise<string | null>
  logout: () => void
}

const Ctx = createContext<A>(null!)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }: { children: ReactNode }) {
  // "users" reste local pour l'instant (la page admin sera branchée au batch B)
  const [users, setUsers] = useStore<User[]>('qolli.users', seedUsers)
  const [token, setToken] = useStore<string | null>('qolli.token', null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) { setUser(null); setLoading(false); return }
    api<User>('/auth/me', { token })
      .then(setUser)
      .catch(() => { setToken(null); setUser(null) })
      .finally(() => setLoading(false))
  }, [token])

  const fail = (e: unknown) => {
    if (e instanceof ApiError) {
      if (e.status === 0) return 'network'
      if (e.status === 401) return 'invalid'
      if (e.status === 403 && ['disabled', 'pending', 'rejected'].includes(e.message)) return e.message
      if (e.status === 409) return 'dup'
    }
    return 'error'
  }

  const login = async (email: string, password: string) => {
    try {
      const r = await api<{ token: string; user: User }>('/auth/login', { method: 'POST', body: { email, password } })
      setUser(r.user); setToken(r.token)
      return null
    } catch (e) { return fail(e) }
  }

  const register = async (n: NewUser) => {
    try {
      const r = await api<{ token?: string; user?: User; status?: string }>('/auth/register', { method: 'POST', body: n })
      if (r.status === 'pending') return 'pending'
      if (r.token && r.user) { setUser(r.user); setToken(r.token) }
      return null
    } catch (e) { return fail(e) }
  }

  const logout = () => { setToken(null); setUser(null) }

  return <Ctx.Provider value={{ user, users, setUsers, loading, token, login, register, logout }}>{children}</Ctx.Provider>
}