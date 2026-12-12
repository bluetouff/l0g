import { signalSeriesChart } from '../../../../lib/signal-series-chart.ts';
import type { APIRoute, GetStaticPaths } from 'astro';
import {
  signalSeriesRegistry,
  type SignalKey,
} from '../../../../lib/signal-history.ts';

export const getStaticPaths = (() =>
  signalSeriesRegistry().map((series) => ({
    params: { slug: series.slug },
    props: { key: series.key },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => signalSeriesChart(props.key as SignalKey, true);
