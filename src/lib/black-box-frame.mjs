import { createHash } from 'node:crypto';
import { publicOperationalData } from './public-operations.mjs';

// Pin both commitments for each approved redaction. Matching a self-declared
// public digest alone would let a rewritten frame bypass archive validation.
const approvedRedactions = new Map([
  ['e2e357bec949c54aca2b578bc0fe1f5bfa8d0e1102a1ff16f0ec8bd3011bb2ff', 'dccd6b108bf3c11d4dcfa4b7e4681fdedb5c21c58f5aed0e0976bfda24ce7c48'],
  ['fe0f2658ee32e455bac97206d0cfc69a60af4e14ebf123cf2caa04fb38d28ce5', '21b1f42d7ca334d8d3a5ae544155f69a8e66d7ac39265ca2956af53c7f0d7420'],
]);

export function stableStringify(input) {
  if (input === null || typeof input !== 'object') return JSON.stringify(input);
  if (Array.isArray(input)) return `[${input.map(stableStringify).join(',')}]`;
  return `{${Object.keys(input).sort().map(key => `${JSON.stringify(key)}:${stableStringify(input[key])}`).join(',')}}`;
}

export const sha256 = input => createHash('sha256').update(input).digest('hex');

/** @param {{frameHash: string, redaction?: {publicContentSha256: string}}} frame */
export function hasValidFrameContent({ frameHash, redaction, ...core }) {
  const calculated = sha256(stableStringify(core));
  if (redaction === undefined) return calculated === frameHash;
  return redaction !== null && Object.keys(redaction).length === 1 &&
    calculated === redaction.publicContentSha256 && calculated === approvedRedactions.get(frameHash);
}

export function publicArchiveFrame(frame) {
  const clean = publicOperationalData(frame);
  if (clean === frame) return frame;
  const { frameHash, ...core } = clean;
  const projected = {
    ...core,
    frameHash,
    redaction: { publicContentSha256: approvedRedactions.get(frameHash) },
  };
  if (!hasValidFrameContent(projected)) throw new Error('Black Box: projection expurgée incompatible avec le registre');
  return projected;
}
