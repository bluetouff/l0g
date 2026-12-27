import source from '../../data/beneficiary-atlas.json';
import { movementsCsv, project } from '../../lib/beneficiary-atlas';

export function GET() {
  return new Response(movementsCsv(project(source)), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
