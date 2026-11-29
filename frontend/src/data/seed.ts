export type Role = 'client' | 'professional' | 'admin'
export type User = { id: number | string; name: string; email: string; role: Role; city: string; active: boolean; photo?: string; approval?: 'pending' | 'approved' | 'rejected' }
export const seedUsers: User[] = [
  { id: 1, name: 'Admin QOLLI', email: 'admin@qolli.demo', role: 'admin', city: 'Tunis', active: true },
  { id: 2, name: 'Karim Ben Salah', email: 'karim@qolli.demo', role: 'professional', city: 'Sfax', active: true },
  { id: 3, name: 'Yasmine Trabelsi', email: 'yasmine@qolli.demo', role: 'client', city: 'Gafsa', active: true },
]
export type Req = { id: number; client: string; service: string; date: string; status: 'pending' | 'accepted' | 'rejected' | 'cancelled' }
export const seedReqs: Req[] = [
  { id: 1, client: 'Yasmine Trabelsi', service: 'Coupe + barbe', date: '2026-11-28 10:00', status: 'pending' },
  { id: 2, client: 'Sami Gharbi', service: 'Coloration', date: '2026-11-29 15:00', status: 'pending' },
  { id: 3, client: 'Amel Jlassi', service: 'Brushing', date: '2026-12-02 09:00', status: 'accepted' },
]
