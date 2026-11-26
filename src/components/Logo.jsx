import { EMBLEM_PATHS, SUBTITLE_PATHS, WORDMARK_PATHS } from './logoPaths.js';

/*
 * Mundoimex & Mundowrcx kurumsal kimlik vektör logoları (resmi tasarım PDF'inden birebir).
 *
 * Hizmet / şirket varyantları (`service`):
 *  - 'lojistik' (varsayılan, ana marka): Turkuaz (#4ACCD4) + Turuncu (#F56600) — Mundoimex Global Lojistik ve Dış Ticaret A.Ş.
 *  - 'gumruk': Turkuaz (#4ACCD4) + Kırmızı (#CE142B) — Mundoimex Gümrük Müşavirliği A.Ş.
 *  - 'geri-donusum': Turkuaz (#4ACCD4) + Yeşil (#4F8B0D) — Mundowrcx Geri Dönüşüm Sanayi ve Ticaret A.Ş.
 *
 * Zemin kuralları (`surface`, PDF s. 6–7):
 *  - 'auto': harfler `currentColor` (açık zeminde koyu, `.on-dark` zeminde beyaz), amblem kendi renklerinde
 *  - 'turkuaz': turkuaz zeminde üst yarım küre beyaz olur
 *  - 'accent': vurgu rengi (turuncu vb.) zemininde alt yarım küre ve X'in sol oku beyaz olur
 *  - 'mono-light': negatif tek renk beyaz
 *  - 'mono-dark': pozitif tek renk koyu
 */

const SERVICE_ACCENT = {
  lojistik: 'var(--lojistik)',
  gumruk: 'var(--gumruk)',
  'geri-donusum': 'var(--geri-donusum)',
  grup: 'var(--lojistik)',
};

const BRAND_LABELS = {
  lojistik: {
    short: 'Mundoimex',
    titled: 'Mundoimex Global Lojistik ve Dış Ticaret A.Ş.',
  },
  gumruk: {
    short: 'Mundoimex',
    titled: 'Mundoimex Gümrük Müşavirliği A.Ş.',
  },
  'geri-donusum': {
    short: 'Mundowrcx',
    titled: 'Mundowrcx Geri Dönüşüm Sanayi ve Ticaret A.Ş.',
  },
  grup: {
    short: 'Mundoimex',
    titled: 'Mundoimex Global Lojistik ve Dış Ticaret A.Ş.',
  },
};

function resolveColors(service, surface) {
  const accent = SERVICE_ACCENT[service] || SERVICE_ACCENT.lojistik;
  if (surface === 'mono-light') {
    return { ink: '#ffffff', top: '#ffffff', bottom: '#ffffff', xLeft: '#ffffff' };
  }
  if (surface === 'mono-dark') {
    return { ink: 'var(--ink)', top: 'var(--ink)', bottom: 'var(--ink)', xLeft: 'var(--ink)' };
  }
  if (surface === 'turkuaz') {
    return { ink: 'var(--ink)', top: '#ffffff', bottom: accent, xLeft: accent };
  }
  if (surface === 'accent') {
    return { ink: 'var(--ink)', top: 'var(--turkuaz)', bottom: '#ffffff', xLeft: '#ffffff' };
  }
  return { ink: 'currentColor', top: 'var(--turkuaz)', bottom: accent, xLeft: accent };
}

/**
 * Bağımsız küre amblemi. Merkezi tam (50, 50) noktasındadır; dönme animasyonlarında yalpalamaz.
 */
export function Emblem({ size = 64, service = 'lojistik', surface = 'auto', spin = false, title, className = '' }) {
  const colors = resolveColors(service, surface);
  return (
    <svg
      viewBox={EMBLEM_PATHS.viewBox}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      style={{ '--emblem-size': typeof size === 'number' ? `${size}px` : size }}
      className={`emblem ${spin ? 'emblem--spin' : ''} ${className}`.trim()}
    >
      <path fill={colors.top} d={EMBLEM_PATHS.top} />
      <path fill={colors.bottom} d={EMBLEM_PATHS.bottom} />
    </svg>
  );
}

/**
 * Kurumsal yazı logosu (`MUNDOiMEX` veya `MUNDOWRCX`).
 * `size`: ana logonun piksel yüksekliğidir (`withTitle` açıldığında ana logo boyu korunur, ünvan altına eklenir).
 */
export function Wordmark({
  service = 'lojistik',
  withTitle = false,
  surface = 'auto',
  size = 28,
  label,
  className = '',
}) {
  const key = service === 'geri-donusum' ? 'mundowrcx' : 'mundoimex';
  const base = WORDMARK_PATHS[key];
  const subKey = service === 'grup' ? 'lojistik' : service;
  const sub = withTitle ? SUBTITLE_PATHS[subKey] : null;
  const viewH = sub ? sub.titledHeight : base.height;
  const heightRatio = viewH / base.height;
  const cssHeight = typeof size === 'number' ? `${+(size * heightRatio).toFixed(2)}px` : `calc(${size} * ${heightRatio.toFixed(4)})`;
  const colors = resolveColors(service, surface);
  const meta = BRAND_LABELS[service] || BRAND_LABELS.lojistik;
  const ariaLabel = label || (withTitle ? meta.titled : meta.short);

  return (
    <span className={`wordmark ${withTitle ? 'wordmark--titled' : ''} ${className}`.trim()} role="img" aria-label={ariaLabel}>
      <svg
        viewBox={`0 0 ${base.width} ${viewH}`}
        style={{ '--wordmark-h': cssHeight, aspectRatio: `${base.width} / ${viewH}` }}
        className="wordmark__svg"
        aria-hidden="true"
      >
        <path fill={colors.ink} d={base.ink} />
        <path fill={colors.xLeft} d={base.xLeft} />
        <path fill={colors.top} d={base.embTop} />
        <path fill={colors.bottom} d={base.embBot} />
        {sub && <path fill={colors.ink} fillRule="evenodd" d={sub.d} />}
      </svg>
    </span>
  );
}
