export type Trip = {
  id: string
  from: string
  to: string
  time: string
  price: number
  seats: number
  driver: string
  car: string
  meeting: string
}

export const trips: Trip[] = [
  { id: 't1', from: 'Gafsa', to: 'Tunis', time: '07:00', price: 25, seats: 3, driver: 'Mohamed', car: 'Renault Clio grise', meeting: 'Station de louage, Gafsa' },
  { id: 't2', from: 'Gafsa', to: 'Tunis', time: '14:30', price: 25, seats: 2, driver: 'Sonia', car: 'Peugeot 208 blanche', meeting: 'Place de la Gare, Gafsa' },
  { id: 't3', from: 'Tunis', to: 'Sfax', time: '08:15', price: 20, seats: 4, driver: 'Walid', car: 'Dacia Logan noire', meeting: 'Station Bab Alioua, Tunis' },
  { id: 't4', from: 'Sfax', to: 'Sousse', time: '16:00', price: 12, seats: 3, driver: 'Amira', car: 'Kia Picanto rouge', meeting: 'Centre-ville, Sfax' },
  { id: 't5', from: 'Sousse', to: 'Tunis', time: '18:00', price: 15, seats: 2, driver: 'Hatem', car: 'Seat Ibiza bleue', meeting: 'Gare routière, Sousse' },
  { id: 't6', from: 'Tunis', to: 'Gafsa', time: '17:00', price: 25, seats: 3, driver: 'Leila', car: 'Hyundai i10 grise', meeting: 'Station Moncef Bey, Tunis' },
]