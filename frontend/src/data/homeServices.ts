export const problems = [
  { id: 'plumbing', name: 'Plomberie', base: 60 },
  { id: 'electricity', name: 'Électricité', base: 55 },
  { id: 'painting', name: 'Peinture', base: 120 },
  { id: 'carpentry', name: 'Menuiserie', base: 90 },
  { id: 'cleaning', name: 'Nettoyage', base: 50 },
  { id: 'appliance', name: 'Réparation d\'électroménager', base: 45 },
]

export const urgencies = [
  { id: 'flexible', name: 'Flexible (cette semaine ou plus tard)', mult: 0.9, delay: 'Sous 5 jours' },
  { id: 'normal', name: 'Normal (sous 48 h)', mult: 1, delay: 'Sous 48 h' },
  { id: 'urgent', name: 'Urgent (aujourd\'hui)', mult: 1.3, delay: 'Aujourd\'hui' },
]

export type Artisan = { id: string; name: string; city: string; factor: number; cats: string[] }

export const artisans: Artisan[] = [
  { id: 'a1', name: 'Atelier Hamdi', city: 'Gafsa', factor: 1, cats: ['plumbing', 'electricity', 'appliance'] },
  { id: 'a2', name: 'Entreprise Ben Ali', city: 'Tunis', factor: 1.15, cats: ['plumbing', 'painting', 'carpentry', 'cleaning'] },
  { id: 'a3', name: 'Service Rapide Sfax', city: 'Sfax', factor: 0.95, cats: ['electricity', 'appliance', 'cleaning'] },
  { id: 'a4', name: 'Maison Nette', city: 'Sousse', factor: 1.05, cats: ['painting', 'cleaning', 'carpentry'] },
  { id: 'a5', name: 'Dépannage Gafsa Plus', city: 'Gafsa', factor: 0.9, cats: ['plumbing', 'painting', 'appliance', 'carpentry'] },
]

export type Quote = { artisan: Artisan; price: number; delay: string }

export function makeQuotes(problem: string, city: string, urgency: string): Quote[] {
  const p = problems.find(x => x.id === problem)
  const u = urgencies.find(x => x.id === urgency)
  if (!p || !u) return []
  return artisans
    .filter(a => a.cats.includes(problem))
    .sort((a, b) => Number(b.city === city) - Number(a.city === city))
    .slice(0, 3)
    .map(a => ({ artisan: a, price: Math.round(p.base * u.mult * a.factor), delay: u.delay }))
}