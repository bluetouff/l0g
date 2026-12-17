import type { APIRoute } from 'astro';
import { buildOpenApiContract, jsonResponse } from '../../lib/agent-surface.ts';

// Keep the journal and health fields identical to the API while making the
// published schema usable by offline validators without fetching OpenAPI.
export const GET: APIRoute = () => {
  const { FilingEventFeed, FilingEvent, FilingEventState, FilingEventSource, RiskConfluence } =
    buildOpenApiContract().components.schemas;
  const definitions = { FilingEventFeed, FilingEvent, FilingEventState, FilingEventSource };
  const localDefinitions = JSON.parse(JSON.stringify(definitions, (key, value) =>
    key === '$ref' ? value.replace('#/components/schemas/', '#/$defs/') : value));
  const { top, count, conviction, ...health } = RiskConfluence.properties;
  const date = { type: ['string', 'null'], format: 'date-time' };
  const amount = { type: ['integer', 'null'], minimum: 0 };
  const id = 'https://l0g.fr/schemas/confluence-snapshot.json';
  return jsonResponse({
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: id,
    $defs: localDefinitions,
    type: 'object',
    additionalProperties: false,
    required: ['schema', 'version', 'items', ...RiskConfluence.required.filter(key => key in health)],
    properties: {
      ...health,
      schema: { const: id },
      version: { const: '2' },
      generated: { type: 'string', format: 'date-time' },
      lastAttemptAt: { type: 'string', format: 'date-time' },
      source: {
        type: 'object', additionalProperties: false, required: ['name', 'url'],
        properties: { name: { const: '13FLOW' }, url: { type: 'string', format: 'uri', pattern: '^https://13flow[.]eu/' } },
      },
      freshness: {
        type: 'object', additionalProperties: false,
        required: ['edgarRefreshVerified'],
        properties: {
          l0gRetrievedAt: date, upstreamGeneratedAt: date,
          institutionalReportDate: { type: ['string', 'null'], format: 'date' },
          upstreamServedFromCache: { type: ['boolean', 'null'] },
          edgarRefreshVerified: { type: 'boolean' },
          validationStatus: { type: ['string', 'null'] },
          scoreInterpretation: { type: ['string', 'null'] },
        },
      },
      filingEvents: { anyOf: [{ $ref: '#/$defs/FilingEventFeed' }, { type: 'null' }] },
      lastKnownCount: { type: 'integer', minimum: 0 },
      items: {
        type: 'array', maxItems: 15,
        items: {
          type: 'object', additionalProperties: false,
          required: ['ticker', 'score', 'quadrant', 'funds', 'trimming', 'net', 'insiders', 'csuite', 'age', 'buy_usd'],
          properties: {
            ticker: { type: 'string', minLength: 1 }, score: { type: 'integer', minimum: 0, maximum: 100 },
            quadrant: { type: 'string' }, funds: amount, trimming: amount, net: { type: ['integer', 'null'] },
            insiders: amount, csuite: amount, age: amount, buy_usd: { type: ['number', 'null'], minimum: 0 },
          },
        },
      },
    },
    if: { properties: { fallbackUsed: { const: true } } },
    then: { properties: { items: { maxItems: 0 }, sourceStatus: { const: 'fallback' } } },
    else: { properties: { items: { minItems: 1 }, sourceStatus: { const: 'ok' } } },
  });
};
