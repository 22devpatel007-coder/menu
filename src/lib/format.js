export function formatPrice(item, symbol = '₹') {
  const currency = typeof symbol === 'string' && symbol ? symbol : '₹';

  if (
    item &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0
  ) {
    return `${currency}${item.price}`;
  }

  if (item && typeof item.priceText === 'string') {
    const text = item.priceText.trim();
    if (text) {
      return text;
    }
  }

  return '—';
}

export function safeHttpsUrl(v) {
  if (typeof v !== 'string') return '';
  const trimmed = v.trim();
  return trimmed.startsWith('https://') ? trimmed : '';
}

export function safeImageUrl(v) {
  if (typeof v !== 'string') return '';
  const trimmed = v.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('https://')) return trimmed;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  return '';
}

export function instagramUrl(v) {
  if (typeof v !== 'string') return '';
  const trimmed = v.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('https://')) {
    return trimmed;
  }

  const handle = trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;
  if (/^[A-Za-z0-9._]{1,30}$/.test(handle)) {
    return `https://www.instagram.com/${handle}`;
  }

  return '';
}

export function telHref(v) {
  if (typeof v !== 'string') return '';
  const cleaned = v.replace(/[^\d+]/g, '');
  return cleaned.length >= 6 ? `tel:${cleaned}` : '';
}

export function resolveSocialLinks(links) {
  if (!Array.isArray(links)) return [];
  return links.reduce((out, link) => {
    if (!link || typeof link.id !== 'string' || typeof link.label !== 'string') {
      return out;
    }
    const label = link.label.trim();
    const href =
      link.id === 'instagram' ? instagramUrl(link.url) : safeHttpsUrl(link.url);
    if (label && href) out.push({ id: link.id, label, href });
    return out;
  }, []);
}