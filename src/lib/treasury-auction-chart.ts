const dayMs = 86_400_000;
const plotWidth = 1000;
const plotHeight = 200;
const left = 5;
const right = 985;
const top = 11;
const bottom = 189;

type Observation = { date: string; value: string | null };
type Point = { x: number; y: number };

export function treasuryTimeline(from: string, to: string) {
  const start = Date.parse(from);
  const end = Date.parse(to);
  const span = Math.max(end - start, dayMs);
  const x = (date: number) => left + (date - start) / span * (right - left);
  const firstYear = Number(from.slice(0, 4));
  const lastYear = Number(to.slice(0, 4));
  const years = lastYear - firstYear;
  const step = years > 20 ? 10 : years > 6 ? 2 : 1;
  const ticks = [];
  for (let year = Math.ceil(firstYear / step) * step; year <= lastYear; year += step) {
    const position = x(Date.UTC(year, 0, 1));
    if (position >= 18 && position <= 965) ticks.push({ year, x: position, percent: position / 10 });
  }
  return { x, ticks };
}

export function treasuryScale(values: number[]) {
  if (!values.length) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const roughStep = (max - min || Math.max(Math.abs(min) * .1, .1)) / 3;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const step = ([1, 2, 2.5, 5, 10].find((candidate) => candidate * magnitude >= roughStep) ?? 10) * magnitude;
  const lowIndex = Math.floor(min / step);
  const highIndex = Math.max(lowIndex + 1, Math.ceil(max / step));
  const low = lowIndex * step;
  const high = highIndex * step;
  const y = (value: number) => bottom - (value - low) / (high - low) * (bottom - top);
  const ticks = Array.from({ length: highIndex - lowIndex + 1 }, (_, index) => {
    const value = Number(((lowIndex + index) * step).toPrecision(8));
    return { value, y: y(value), percent: y(value) / 2 };
  });
  return { y, ticks };
}

export function treasuryPlot(
  observations: Observation[],
  timeline: ReturnType<typeof treasuryTimeline>,
  scale = treasuryScale(observations.flatMap(({ value }) => value === null ? [] : [Number(value)])),
) {
  if (!scale || observations.every(({ value }) => value === null)) return null;
  const { y, ticks } = scale;

  const segments: Point[][] = [];
  let segment: Point[] = [];
  let lastTime: number | undefined;
  for (const { date, value } of observations) {
    const time = Date.parse(date);
    if (value === null || (lastTime !== undefined && time - lastTime > 366 * dayMs)) {
      if (segment.length) segments.push(segment);
      segment = [];
    }
    if (value !== null) segment.push({ x: timeline.x(time), y: y(Number(value)) });
    lastTime = time;
  }
  if (segment.length) segments.push(segment);

  const paths = segments.map((points) => {
    const first = points[0];
    const last = points.at(-1)!;
    const line = points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
    const area = points.length > 1
      ? `${line} L${last.x.toFixed(2)} ${bottom} L${first.x.toFixed(2)} ${bottom} Z`
      : '';
    return { line, area };
  });

  const latest = segments.at(-1)?.at(-1);
  return {
    plotWidth, plotHeight, ticks, paths,
    isolated: segments.filter((points) => points.length === 1).map(([point]) => point),
    latest: latest ? { left: latest.x / 10, top: latest.y / 2 } : null,
  };
}
import { maturities } from './treasury-tenors.mjs';


export type TreasuryChartMeasure = 'highYieldPct' | 'bidToCover';
type ChartRow = { auctionDate: string; maturity: number } & Record<TreasuryChartMeasure, string | null>;

export function treasuryChart(rows: ChartRow[], key: TreasuryChartMeasure, timeline: ReturnType<typeof treasuryTimeline>) {
  const scale = treasuryScale(rows.flatMap((row) => row[key] === null ? [] : [Number(row[key])]));
  const byMaturity = Map.groupBy(rows, (row) => row.maturity);
  return {
    ticks: scale?.ticks ?? [],
    vertical: timeline.ticks.map(({ x }) => `M${x} 11 V189`).join(' '),
    horizontal: scale?.ticks.map(({ y }) => `M0 ${y} H1000`).join(' ') ?? '',
    series: maturities.map((maturity) => {
      const points = (byMaturity.get(maturity) ?? []).map((row) => ({ date: row.auctionDate, value: row[key] }));
      const plot = treasuryPlot(points, timeline, scale);
      return {
        maturity,
        area: plot?.paths.map(({ area }) => area).join(' ') ?? '',
        line: plot?.paths.map(({ line }) => line).join(' ') ?? '',
        dots: plot?.isolated.map(({ x, y }) => `M${x - 3} ${y} a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0`).join(' ') ?? '',
      };
    }),
  };
}
