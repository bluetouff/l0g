import { englishHistory } from '../../../../lib/signal-downloads-en.ts';
import type { APIRoute, GetStaticPaths } from 'astro';
import {
  signalSeriesRegistry,
  type SignalKey,
} from '../../../../lib/signal-history.ts';
import { ndjsonResponse } from '../../../../lib/agent-surface.ts';

export const getStaticPaths = (() =>
  signalSeriesRegistry().map((series) => ({
    params: { slug: series.slug },
    props: { key: series.key },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const history = englishHistory(props.key as SignalKey);
  const { version, generated, schema, coverage, policy, series } = history;
  return ndjsonResponse([
    { recordType: 'meta', version, generated, schema, coverage, policy, series },
    ...history.observations, ...history.levelChanges,
  ]);
};
