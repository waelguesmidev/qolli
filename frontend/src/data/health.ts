export type Doctor = {
  id: string
  name: string
  specialty: string
  city: string
  clinic: string
  address: string
  fee: number
}

export const specialties = ['Médecine générale', 'Pédiatrie', 'Dermatologie', 'Cardiologie', 'Dentisterie']

export const doctors: Doctor[] = [
  { id: 'h1', name: 'Dr Salma Ben Youssef', specialty: 'Médecine générale', city: 'Tunis', clinic: 'Cabinet El Menzah', address: 'Avenue Principale, El Menzah', fee: 40 },
  { id: 'h2', name: 'Dr Anis Mejri', specialty: 'Pédiatrie', city: 'Sfax', clinic: 'Clinique Les Oliviers', address: 'Route de Tunis, Sfax', fee: 50 },
  { id: 'h3', name: 'Dr Rim Chaabane', specialty: 'Dermatologie', city: 'Sousse', clinic: 'Cabinet Kantaoui', address: 'Boulevard 14 Janvier, Sousse', fee: 60 },
  { id: 'h4', name: 'Dr Mehdi Gharbi', specialty: 'Cardiologie', city: 'Gafsa', clinic: 'Clinique Er-Rayhane', address: 'Centre-ville, Gafsa', fee: 70 },
  { id: 'h5', name: 'Dr Nour Hamdi', specialty: 'Dentisterie', city: 'Gafsa', clinic: 'Cabinet Dentaire Gafsa', address: 'Rue Habib Bourguiba, Gafsa', fee: 45 },
  { id: 'h6', name: 'Dr Karim Zouari', specialty: 'Médecine générale', city: 'Sfax', clinic: 'Cabinet Sakiet Ezzit', address: 'Route de Gremda, Sfax', fee: 35 },
]

export const slots = ['08:30', '09:30', '10:30', '11:30', '14:00', '15:00', '16:00']