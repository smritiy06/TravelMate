export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateRange(start, end) {
  if (!start) return 'Dates not set';
  if (!end) return formatDate(start);
  const s = new Date(start);
  const e = new Date(end);
  const sMonth = s.toLocaleDateString('en-IN', { month: 'short' });
  const eMonth = e.toLocaleDateString('en-IN', { month: 'short' });
  if (sMonth === eMonth) {
    return `${s.getDate()}–${e.getDate()} ${sMonth} ${e.getFullYear()}`;
  }
  return `${formatDate(start)} – ${formatDate(end)}`;
}

export function getDurationText(days) {
  if (!days) return '';
  if (days === 1) return '1 day';
  return `${days} days`;
}

export function formatCurrency(amount, currency = '₹') {
  if (amount === undefined || amount === null) return '';
  if (currency === '₹') {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
  return `${currency}${amount.toLocaleString()}`;
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
