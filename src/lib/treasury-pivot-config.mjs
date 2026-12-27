export const pivotAxes = Object.freeze({ year: 'Année', decade: 'Décennie' });
export const pivotTypes = Object.freeze({ all: 'Tous les types', new: 'Nouvelles émissions', reopening: 'Réouvertures' });
export const pivotMetrics = Object.freeze({
  yield: { label: 'Rendement moyen', column: 'yield', aggregate: 'avg' },
  cover: { label: 'Bid-to-cover moyen', column: 'cover', aggregate: 'avg' },
  count: { label: 'Nombre d’adjudications', column: 'count', aggregate: 'sum' },
  offer: { label: 'Montant annoncé cumulé', column: 'offer', aggregate: 'sum' },
});
