// Nombres à la française : 206.3 -> « 206,3 », 13096 -> « 13 096 »
export function fr(x, dec = 1) {
  if (x === null || x === undefined || Number.isNaN(x)) return '—'
  return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec })
}
