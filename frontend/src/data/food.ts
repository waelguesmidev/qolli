export type Dish = { id: string; name: string; price: number }
export type Resto = { id: string; name: string; city: string; cuisine: string; dishes: Dish[] }
export type Order = {
  id: number
  client: string
  restaurant: string
  lines: { name: string; qty: number; price: number }[]
  mode: 'pickup' | 'delivery'
  total: number
  status: 'pending'
  date: string
}

export const DELIVERY_FEE = 5

export const restos: Resto[] = [
  { id: 'r1', name: 'Dar Zitouna', city: 'Tunis', cuisine: 'Cuisine tunisienne',
    dishes: [{ id: 'd1', name: 'Couscous à l\'agneau', price: 22 }, { id: 'd2', name: 'Brik à l\'œuf', price: 4 }, { id: 'd3', name: 'Salade méchouia', price: 7 }] },
  { id: 'r2', name: 'Chez Mongi', city: 'Sfax', cuisine: 'Grillades',
    dishes: [{ id: 'd4', name: 'Mixed grill', price: 28 }, { id: 'd5', name: 'Lablabi', price: 6 }, { id: 'd6', name: 'Jus d\'orange', price: 4 }] },
  { id: 'r3', name: 'Pizza Sidi Bou', city: 'Sousse', cuisine: 'Pizzeria',
    dishes: [{ id: 'd7', name: 'Pizza margherita', price: 14 }, { id: 'd8', name: 'Pizza thon', price: 17 }, { id: 'd9', name: 'Tiramisu', price: 8 }] },
  { id: 'r4', name: 'Café Gafsa', city: 'Gafsa', cuisine: 'Sandwichs et plats du jour',
    dishes: [{ id: 'd10', name: 'Sandwich fricassé', price: 3 }, { id: 'd11', name: 'Plat du jour', price: 12 }, { id: 'd12', name: 'Thé à la menthe', price: 2 }] },
]