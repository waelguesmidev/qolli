export type Kind = 'car' | 'apartment' | 'house'
export type Listing = {
  id: string
  kind: Kind
  name: string
  city: string
  price: number
  details: string
}

export const kinds: { id: Kind; name: string; unit: string }[] = [
  { id: 'car', name: 'Voiture', unit: 'jour' },
  { id: 'apartment', name: 'Appartement', unit: 'nuit' },
  { id: 'house', name: 'Maison', unit: 'nuit' },
]

export const listings: Listing[] = [
  { id: 'l1', kind: 'car', name: 'Renault Clio 5', city: 'Tunis', price: 90, details: '5 places · manuelle · essence' },
  { id: 'l2', kind: 'car', name: 'Peugeot 208', city: 'Gafsa', price: 80, details: '5 places · manuelle · diesel' },
  { id: 'l3', kind: 'car', name: 'Kia Picanto', city: 'Sfax', price: 70, details: '4 places · automatique · essence' },
  { id: 'l4', kind: 'apartment', name: 'Appartement S+2 centre-ville', city: 'Sousse', price: 120, details: '2 chambres · 4 personnes · climatisé' },
  { id: 'l5', kind: 'apartment', name: 'Studio meublé', city: 'Tunis', price: 85, details: '1 chambre · 2 personnes · wifi' },
  { id: 'l6', kind: 'house', name: 'Maison traditionnelle avec cour', city: 'Nabeul', price: 220, details: '3 chambres · 6 personnes · jardin' },
  { id: 'l7', kind: 'house', name: 'Villa avec piscine', city: 'Bizerte', price: 350, details: '4 chambres · 8 personnes · piscine' },
  { id: 'l8', kind: 'apartment', name: 'Appartement S+1 calme', city: 'Gafsa', price: 70, details: '1 chambre · 3 personnes · parking' },
]

export type RentalBooking = { listingId: string; start: string; end: string }

export const days = (start: string, end: string) =>
  Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86400000)

export const overlaps = (a: RentalBooking, start: string, end: string) =>
  start < a.end && a.start < end