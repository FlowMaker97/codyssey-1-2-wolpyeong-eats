export function formatPrice(price) {
  const value = Number(price)
  if (!Number.isFinite(value)) return '가격 미정'
  return `${value.toLocaleString('ko-KR')}원`
}

export function formatRating(rating) {
  const value = Number(rating)
  if (!Number.isFinite(value)) return '—'
  return value.toFixed(1)
}

export function formatDate(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function zoneBadgeVariant(zone) {
  return zone === '남쪽' ? 'south' : 'north'
}
