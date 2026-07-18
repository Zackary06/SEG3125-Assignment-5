import { useEffect, useState } from 'react'
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { ITEM_KEYS, ITEM_COLORS, ITEM_DASH, CHART_ROWS, MONTH_COUNT, PRICES, monthDate } from './data.js'
import { t, itemName, itemShort, fmtPrice, fmtPriceTick, fmtMonthShort, fmtMonthLong } from './i18n.js'

const AXIS_TICK = { fill: '#5f6f63', fontSize: 12 }

function LineTooltip({ active, payload, label, lang }) {
  if (!active || !payload?.length) return null
  return (
    <div className="tooltip">
      <p className="tooltip-label">{fmtMonthLong(lang, monthDate(label))}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="tooltip-row">
          <span className="tooltip-dot" style={{ background: entry.color }} />
          {itemName(lang, entry.dataKey)}{t(lang, 'colon')}<strong>{fmtPrice(lang, entry.value)}</strong>
        </p>
      ))}
    </div>
  )
}

function BarTooltip({ active, payload, lang }) {
  if (!active || !payload?.length) return null
  const row = payload[0].payload
  return (
    <div className="tooltip">
      <p className="tooltip-label">{itemName(lang, row.key)}</p>
      <p className="tooltip-row">
        <strong>{fmtPrice(lang, row.price)}</strong>
      </p>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [selected, setSelected] = useState(['tomatoes', 'milk', 'eggs'])
  const [monthIdx, setMonthIdx] = useState(MONTH_COUNT - 1)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t(lang, 'appTitle')
  }, [lang])

  const toggleItem = (key) => {
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
  }

  // Whole-dollar Y ticks: Recharts' auto ticks can land on half dollars, and two
  // of those collide once rounded to "$7" / "7 $".
  const selKeys = ITEM_KEYS.filter((k) => selected.includes(k))
  const selVals = selKeys.flatMap((k) => PRICES[k])
  const yLo = Math.floor(Math.min(...selVals))
  const yHi = Math.ceil(Math.max(...selVals))
  const yStep = Math.max(1, Math.ceil((yHi - yLo) / 4))
  const yTicks = []
  for (let v = yLo; ; v += yStep) {
    yTicks.push(v)
    if (v >= yHi) break
  }

  const barData = ITEM_KEYS.map((key) => ({ key, price: PRICES[key][monthIdx] }))
  const maxKey = barData.reduce((a, b) => (b.price > a.price ? b : a)).key
  const maxPrice = PRICES[maxKey][monthIdx]

  return (
    <div className="app">
      <header className="header">
        <div className="header-text">
          <h1>{t(lang, 'appTitle')}</h1>
          <p className="subtitle">{t(lang, 'appSubtitle')}</p>
          <span className="badge">{t(lang, 'badge')}</span>
        </div>
        <div className="lang-toggle" role="group" aria-label={t(lang, 'langGroupLabel')}>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
          >
            EN
          </button>
          <span aria-hidden="true" className="lang-divider">|</span>
          <button
            type="button"
            className={lang === 'fr' ? 'active' : ''}
            aria-pressed={lang === 'fr'}
            onClick={() => setLang('fr')}
          >
            FR
          </button>
        </div>
      </header>

      <main className="grid">
        <section className="card" aria-label={t(lang, 'chart1Title')}>
          <h2>{t(lang, 'chart1Title')}</h2>
          <p className="card-subtitle">{t(lang, 'chart1Subtitle')}</p>

          <fieldset className="item-picker">
            <legend>{t(lang, 'pickHint')}</legend>
            {ITEM_KEYS.map((key) => {
              const checked = selected.includes(key)
              const disabled = (!checked && selected.length >= 3) || (checked && selected.length <= 1)
              return (
                <label key={key} className={`check${disabled ? ' disabled' : ''}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={() => toggleItem(key)}
                    style={{ accentColor: ITEM_COLORS[key] }}
                  />
                  {itemShort(lang, key)}
                </label>
              )
            })}
          </fieldset>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={CHART_ROWS} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="#e6eae2" />
              <XAxis
                dataKey="i"
                interval={3}
                tickLine={false}
                axisLine={{ stroke: '#c9d2c4' }}
                tick={AXIS_TICK}
                tickFormatter={(i) => fmtMonthShort(lang, monthDate(i))}
              />
              <YAxis
                width={48}
                tickLine={false}
                axisLine={false}
                tick={AXIS_TICK}
                domain={[yTicks[0], yTicks[yTicks.length - 1]]}
                ticks={yTicks}
                tickFormatter={(v) => fmtPriceTick(lang, v)}
              />
              <Tooltip content={<LineTooltip lang={lang} />} />
              <Legend
                formatter={(value) => <span className="legend-text">{value}</span>}
              />
              {selKeys.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={itemName(lang, key)}
                  stroke={ITEM_COLORS[key]}
                  strokeDasharray={ITEM_DASH[key]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className="card" aria-label={t(lang, 'chart2Title')}>
          <h2>{t(lang, 'chart2Title')}</h2>
          <p className="card-subtitle">{t(lang, 'chart2Subtitle')}</p>

          <div className="month-picker">
            <label htmlFor="month-select">{t(lang, 'monthLabel')}</label>
            <select
              id="month-select"
              value={monthIdx}
              onChange={(e) => setMonthIdx(Number(e.target.value))}
            >
              {Array.from({ length: MONTH_COUNT }, (_, i) => (
                <option key={i} value={i}>
                  {fmtMonthLong(lang, monthDate(i))}
                </option>
              ))}
            </select>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} layout="vertical" margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
              <CartesianGrid horizontal={false} stroke="#e6eae2" />
              <XAxis
                type="number"
                domain={[0, 'auto']}
                tickLine={false}
                axisLine={{ stroke: '#c9d2c4' }}
                tick={AXIS_TICK}
                tickFormatter={(v) => fmtPriceTick(lang, v)}
              />
              <YAxis
                type="category"
                dataKey="key"
                width={132}
                tickLine={false}
                axisLine={false}
                tick={AXIS_TICK}
                tickFormatter={(k) => itemShort(lang, k)}
              />
              <Tooltip content={<BarTooltip lang={lang} />} cursor={{ fill: 'rgba(27, 42, 32, 0.05)' }} />
              <Bar dataKey="price" barSize={20} radius={[0, 4, 4, 0]}>
                {barData.map((d) => (
                  <Cell key={d.key} fill={d.key === maxKey ? '#b3302a' : '#7e8f78'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <p className="insight">
            {t(lang, 'insightPrefix')} {fmtMonthLong(lang, monthDate(monthIdx))}
            {t(lang, 'colon')}
            <strong>{itemShort(lang, maxKey)}</strong>, {t(lang, 'insightAt')}{' '}
            <strong className="insight-price">{fmtPrice(lang, maxPrice)}</strong>
          </p>
        </section>
      </main>
    </div>
  )
}
