import { scaleLinear, scaleUtc } from "d3-scale";
import { line } from "d3-shape";
import weeklySpreads from "./weekly-spreads.json";
import styles from "./ai-credit-spreads.module.css";

const observations = weeklySpreads.map((row) => ({ ...row, date: new Date(row.date) }));
const first = observations[0];
const latest = observations[observations.length - 1];
const series = [
  { key: "aiBasket", label: "A.I. basket", className: styles.aiBasket, labelOffset: -7 },
  { key: "cdxIg", label: "Average market", className: styles.benchmark, labelOffset: 15 },
] as const;

const width = 320;
const left = 29;
const right = 310;
const top = 19;
const bottom = 163;
const x = scaleUtc([first.date, latest.date], [left, right]);
const y = scaleLinear([0, 160], [bottom, top]);
const spreadTicks = [0, 80, 160];
const dateTicks = [
  first.date,
  new Date("2025-10-01"),
  new Date("2026-01-01"),
  new Date("2026-04-01"),
  new Date("2026-07-01"),
  new Date("2026-10-01"),
  latest.date,
];
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export function AiCreditSpreads() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <strong>A.I. credit spreads pulled away in 2026</strong>
        <span>Five-year CDS spreads, basis points</span>
      </figcaption>
      <svg className={styles.chart} viewBox={`0 0 ${width} 187`} role="img" aria-labelledby="ai-credit-spreads-title ai-credit-spreads-description">
        <title id="ai-credit-spreads-title">A.I. basket and average market credit spreads</title>
        <desc id="ai-credit-spreads-description">
          From August 2025 to December 2026, the eight-company A.I. basket rose from {first.aiBasket} to {latest.aiBasket} basis points.
          The market benchmark, CDX IG, rose from {first.cdxIg} to {latest.cdxIg} basis points over the same period.
        </desc>
        {spreadTicks.map((tick) => (
          <g key={tick}>
            <line className={tick === 0 ? styles.axis : styles.grid} x1={left} x2={right} y1={y(tick)} y2={y(tick)} />
            <text x={left - 6} y={y(tick)} textAnchor="end" dominantBaseline="middle">{tick}</text>
          </g>
        ))}
        {dateTicks.map((date, index) => (
          <g key={date.toISOString()}>
            <line className={styles.axis} x1={x(date)} x2={x(date)} y1={bottom} y2={bottom + 4} />
            <text x={x(date)} y={bottom + 17} textAnchor={index === dateTicks.length - 1 ? "end" : "middle"}>
              {month.format(date)}
              {index === 0 || date.getUTCMonth() === 0 ? ` ’${String(date.getUTCFullYear()).slice(-2)}` : null}
            </text>
          </g>
        ))}
        {series.map(({ key, label, className, labelOffset }) => {
          const path = line<(typeof observations)[number]>((row) => x(row.date), (row) => y(row[key]));
          return (
            <g key={key} className={className}>
              <path d={path(observations) ?? undefined} />
              <text className={styles.seriesLabel} x={right - 8} y={y(latest[key]) + labelOffset} textAnchor="end">
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <small className={styles.source}>Data from iRates</small>
    </figure>
  );
}
