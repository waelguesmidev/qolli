import { useCallback, useEffect, useState } from 'react'
import { api } from './api'
import { useAuth } from './context/Auth'

export type ApiReq = {
  id: string
  client: string
  service: string
  date: string
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled'
}

export type ApiOrder = {
  id: string
  restaurant: string
  lines: { name: string; qty: number; price: number }[]
  mode: 'pickup' | 'delivery'
  total: number
  created: string
}

export function useCreateRequest() {
  const { token } = useAuth()
  return async (service: string, date: string): Promise<boolean> => {
    try {
      await api('/requests', { method: 'POST', token, body: { service, date } })
      return true
    } catch {
      return false
    }
  }
}

export function useRequests() {
  const { token } = useAuth()
  const [reqs, setReqs] = useState<ApiReq[]>([])
  const reload = useCallback(async () => {
    try { setReqs(await api<ApiReq[]>('/requests', { token })) } catch { /* ignore */ }
  }, [token])
  useEffect(() => { reload() }, [reload])
  const setStatus = async (id: string, status: 'accepted' | 'rejected' | 'cancelled') => {
    try {
      await api(`/requests/${id}/status`, { method: 'PATCH', token, body: { status } })
      await reload()
    } catch { /* ignore */ }
  }
  return { reqs, setStatus }
}

export function useOrders() {
  const { token } = useAuth()
  const [orders, setOrders] = useState<ApiOrder[]>([])
  useEffect(() => {
    api<ApiOrder[]>('/orders', { token }).then(setOrders).catch(() => setOrders([]))
  }, [token])
  return orders
}