import { fromParse5 } from 'hast-util-from-parse5';
import { parse, parseFragment } from 'parse5';

// The indexation and visibility reports consume DOM structure and rendered
// text. Source offsets are only needed by other audits, such as hero images.
export function auditHtmlTree(html, { fragment = false } = {}) {
  const parser = fragment ? parseFragment : parse;
  return fromParse5(parser(html, { scriptingEnabled: false, sourceCodeLocationInfo: false }));
}
