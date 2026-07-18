// All UI strings for both languages, plus Intl-based formatters.
// t(lang, key) looks a string up; item names live under items/itemsShort.

export const STRINGS = {
  en: {
    appTitle: 'Canadian Grocery Price Dashboard',
    appSubtitle: 'Average retail prices of six everyday grocery items, January 2024 to December 2025.',
    badge: 'Synthetic data for coursework — not real prices',
    langGroupLabel: 'Language',
    chart1Title: 'Price trends over time',
    chart1Subtitle: 'Monthly average price of the selected items across the full 24-month period.',
    chart2Title: 'Item comparison for one month',
    chart2Subtitle: 'Average price of all six items in the selected month; the priciest item is highlighted.',
    pickHint: 'Pick 1 to 3 items to plot',
    monthLabel: 'Month',
    priceAxis: 'Average price (CAD)',
    insightPrefix: 'Priciest item in',
    insightAt: 'at',
    colon: ': ', // French puts a space before the colon; English does not
    items: {
      tomatoes: 'Tomatoes (per kg)',
      bread: 'Bread (675 g)',
      milk: 'Milk (4 L)',
      eggs: 'Eggs (dozen)',
      chicken: 'Chicken breast (per kg)',
      apples: 'Apples (per kg)',
    },
    itemsShort: {
      tomatoes: 'Tomatoes',
      bread: 'Bread',
      milk: 'Milk',
      eggs: 'Eggs',
      chicken: 'Chicken breast',
      apples: 'Apples',
    },
  },
  fr: {
    appTitle: 'Tableau de bord des prix d’épicerie au Canada',
    appSubtitle: 'Prix de détail moyens de six aliments courants, de janvier 2024 à décembre 2025.',
    badge: 'Données synthétiques à des fins de cours — prix non réels',
    langGroupLabel: 'Langue',
    chart1Title: 'Évolution des prix dans le temps',
    chart1Subtitle: 'Prix moyen mensuel des articles sélectionnés sur toute la période de 24 mois.',
    chart2Title: 'Comparaison des articles pour un mois',
    chart2Subtitle: 'Prix moyen des six articles pour le mois choisi; l’article le plus cher est mis en évidence.',
    pickHint: 'Choisissez de 1 à 3 articles à tracer',
    monthLabel: 'Mois',
    priceAxis: 'Prix moyen (CAD)',
    insightPrefix: 'Article le plus cher en',
    insightAt: 'à',
    colon: ' : ',
    items: {
      tomatoes: 'Tomates (le kg)',
      bread: 'Pain (675 g)',
      milk: 'Lait (4 L)',
      eggs: 'Œufs (la douzaine)',
      chicken: 'Poitrine de poulet (le kg)',
      apples: 'Pommes (le kg)',
    },
    itemsShort: {
      tomatoes: 'Tomates',
      bread: 'Pain',
      milk: 'Lait',
      eggs: 'Œufs',
      chicken: 'Poitrine de poulet',
      apples: 'Pommes',
    },
  },
}

export const t = (lang, key) => STRINGS[lang][key] ?? key
export const itemName = (lang, key) => STRINGS[lang].items[key]
export const itemShort = (lang, key) => STRINGS[lang].itemsShort[key]

const LOCALES = { en: 'en-CA', fr: 'fr-CA' }

// "$3.99" in en-CA, "3,99 $" in fr-CA
export const fmtPrice = (lang, value) =>
  new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'CAD' }).format(value)

// Whole-dollar axis ticks: "$5" / "5 $"
export const fmtPriceTick = (lang, value) =>
  new Intl.NumberFormat(LOCALES[lang], {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(value)

// "Jan 2024" / "janv. 2024" for axis ticks
export const fmtMonthShort = (lang, date) =>
  new Intl.DateTimeFormat(LOCALES[lang], { month: 'short', year: 'numeric' }).format(date)

// "January 2024" / "janvier 2024" for the dropdown, tooltips and insight line
export const fmtMonthLong = (lang, date) =>
  new Intl.DateTimeFormat(LOCALES[lang], { month: 'long', year: 'numeric' }).format(date)
