import { Scissors, Stethoscope, UtensilsCrossed, Wrench, Car, KeyRound } from 'lucide-react'
export type Status = 'available' | 'pilot' | 'soon'
export const categories = [
  { id: 'beauty', icon: Scissors, status: 'available' as Status, g: '#c98a6b,#7a4a3a' },
  { id: 'health', icon: Stethoscope, status: 'available' as Status, g: '#6fb3c8,#2f6b7d' },
  { id: 'food', icon: UtensilsCrossed, status: 'available' as Status, g: '#e0a34a,#8a5a14' },
  { id: 'home', icon: Wrench, status: 'pilot' as Status, g: '#7fae8c,#2f5f45' },
  { id: 'mobility', icon: Car, status: 'pilot' as Status, g: '#8a9bd1,#3b4a86' },
  { id: 'rental', icon: KeyRound, status: 'soon' as Status, g: '#b79ad0,#5d3f7c' },
]
export const cities = ['Tunis', 'Sfax', 'Sousse', 'Gafsa', 'Nabeul', 'Bizerte']
