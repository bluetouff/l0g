import { englishHistory } from '../../../../lib/signal-downloads-en.ts';
import type { APIRoute, GetStaticPaths } from 'astro';
import {
  observationsCsv,
  signalSeriesRegistry,
  type SignalKey,
} from '../../../../lib/signal-history.ts';
import { textResponse } from '../../../../lib/agent-surface.ts';

export const getStaticPaths = (() =>
  signalSeriesRegistry().map((series) => ({
    params: { slug: series.slug },
    props: { key: series.key },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const history = englishHistory(props.key as SignalKey);
  return textResponse(observationsCsv(history.observations), 'text/csv; charset=utf-8');
};
