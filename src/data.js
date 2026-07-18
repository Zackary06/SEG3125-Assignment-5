// SYNTHETIC DATA — plausible AI-generated values for coursework, not real prices.
// Average retail price in CAD, one value per month, Jan 2024 – Dec 2025 (24 months).
// Mild seasonality: tomatoes peak in winter, apples dip at fall harvest,
// eggs climb steadily, chicken has a summer (BBQ) bump.

export const ITEM_KEYS = ['tomatoes', 'bread', 'milk', 'eggs', 'chicken', 'apples']

export const MONTH_COUNT = 24

// Month index 0 = January 2024 … 23 = December 2025.
export const monthDate = (i) => new Date(2024 + Math.floor(i / 12), i % 12, 1)

export const PRICES = {
  tomatoes: [6.59, 6.68, 6.74, 6.34, 6.08, 5.44, 5.28, 5.26, 5.33, 5.70, 6.14, 6.60, 6.93, 6.85, 6.90, 6.53, 6.11, 5.76, 5.56, 5.34, 5.42, 5.79, 6.18, 6.60],
  bread: [3.52, 3.52, 3.54, 3.46, 3.43, 3.42, 3.43, 3.43, 3.51, 3.53, 3.60, 3.59, 3.65, 3.63, 3.65, 3.59, 3.55, 3.57, 3.54, 3.60, 3.61, 3.64, 3.68, 3.74],
  milk: [7.22, 7.27, 7.26, 7.36, 7.42, 7.41, 7.40, 7.39, 7.45, 7.37, 7.36, 7.42, 7.44, 7.41, 7.43, 7.52, 7.51, 7.59, 7.61, 7.54, 7.60, 7.59, 7.58, 7.53],
  eggs: [4.39, 4.47, 4.45, 4.42, 4.42, 4.44, 4.53, 4.53, 4.65, 4.70, 4.76, 4.82, 4.78, 4.82, 4.84, 4.76, 4.81, 4.84, 4.87, 4.99, 5.04, 5.09, 5.19, 5.26],
  chicken: [12.97, 13.25, 13.15, 13.56, 13.61, 13.91, 14.01, 14.04, 14.01, 13.87, 13.55, 13.56, 13.58, 13.57, 13.92, 14.12, 14.32, 14.57, 14.60, 14.66, 14.55, 14.30, 14.17, 13.96],
  apples: [5.06, 5.35, 5.43, 5.63, 5.51, 5.42, 5.15, 4.87, 4.78, 4.71, 4.78, 4.95, 5.33, 5.51, 5.70, 5.63, 5.67, 5.48, 5.23, 5.05, 5.01, 4.90, 4.95, 5.12],
}

// Rows shaped for Recharts: one object per month with every item's price.
export const CHART_ROWS = Array.from({ length: MONTH_COUNT }, (_, i) => {
  const row = { i }
  for (const k of ITEM_KEYS) row[k] = PRICES[k][i]
  return row
})

// Fixed series color per item (colors follow the item, never the selection order).
export const ITEM_COLORS = {
  tomatoes: '#eb6834',
  bread: '#9c6f00',
  milk: '#2a78d6',
  eggs: '#d55181',
  chicken: '#4a3aa7',
  apples: '#008300',
}

// Bread's amber sits between tomato orange and apple green on the red-green
// (deutan) confusion axis, so its line also carries a dash as a second cue.
export const ITEM_DASH = {
  bread: '6 3',
}
