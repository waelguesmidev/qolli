export type Salon = {
  id: string
  name: string
  city: string
  pros: string[]
  services: { name: string; price: number }[]
}

export const salons: Salon[] = [
  { id: 's1', name: 'Salon Yasmine', city: 'Tunis', pros: ['Yasmine', 'Ines'],
    services: [{ name: 'Brushing', price: 25 }, { name: 'Coloration', price: 90 }, { name: 'Soin', price: 60 }] },
  { id: 's2', name: 'Barbier Karim', city: 'Sfax', pros: ['Karim', 'Walid'],
    services: [{ name: 'Coupe', price: 15 }, { name: 'Barbe', price: 10 }] },
  { id: 's3', name: 'Studio Amel', city: 'Sousse', pros: ['Amel'],
    services: [{ name: 'Coupe', price: 30 }, { name: 'Brushing', price: 28 }, { name: 'Soin', price: 55 }] },
  { id: 's4', name: 'Coiffure Hedi', city: 'Gafsa', pros: ['Hedi', 'Sami'],
    services: [{ name: 'Coupe', price: 12 }, { name: 'Barbe', price: 8 }, { name: 'Coloration', price: 45 }] },
]

export const slots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00']