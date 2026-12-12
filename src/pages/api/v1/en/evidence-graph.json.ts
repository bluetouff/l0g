import type { APIRoute } from 'astro';
import { loadAgentContent } from '../../../../lib/agent-content.ts';
import { buildEnglishEvidenceGraphSurface, jsonResponse } from '../../../../lib/agent-surface.ts';

export const GET: APIRoute = async () => {
  const { posts } = await loadAgentContent();

  return jsonResponse(buildEnglishEvidenceGraphSurface(posts));
};
