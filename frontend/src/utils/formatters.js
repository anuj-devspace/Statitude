export function formatCurrency(amount) {
  if (amount === 0 || amount === '0') return '₹0 (Free)';
  if (!amount) return 'Free / Nil';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(mins) {
  if (!mins || mins === 0) return 'Immediate';
  if (mins < 60) return `${mins} mins`;
  const hours = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  if (remainingMins === 0) return `${hours} hr${hours > 1 ? 's' : ''}`;
  return `${hours} hr ${remainingMins} min`;
}

export function formatDate(dateString) {
  if (!dateString) return 'Not recorded';
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function getMunicipalityMeta(code) {
  switch (code?.toUpperCase()) {
    case 'PMC':
      return { name: 'Pune Municipal Corporation', city: 'Pune', color: '#3B82F6', badgeClass: 'badge-pmc' };
    case 'BMC':
      return { name: 'Brihanmumbai Municipal Corporation', city: 'Mumbai', color: '#10B981', badgeClass: 'badge-bmc' };
    case 'PCMC':
      return { name: 'Pimpri Chinchwad Municipal Corporation', city: 'Pimpri-Chinchwad', color: '#8B5CF6', badgeClass: 'badge-pcmc' };
    case 'STATEWIDE':
      return { name: 'Maharashtra Statewide Services', city: 'All Cities', color: '#F59E0B', badgeClass: 'badge-statewide' };
    default:
      return { name: code || 'General', city: 'Maharashtra', color: '#64748B', badgeClass: 'badge-general' };
  }
}
