import { EMBLEM_PATHS, SUBTITLE_PATHS, WORDMARK_PATHS } from './logoPaths.js';

/*
 * Mundoimex Global Lojistik ve Dış Ticaret A.Ş. kurumsal kimlik vektör logosu
 * (resmi tasarım PDF'inden birebir: Turkuaz #4ACCD4 + Turuncu #F56600).
 *
 * Zemin kuralları (`surface`, PDF s. 6–7):
 *  - 'auto': harfler `currentColor` (açık zeminde koyu, `.on-dark` zeminde beyaz), amblem kendi renklerinde
 *  - 'turkuaz': turkuaz zeminde üst yarım küre beyaz olur
 *  - 'accent': vurgu rengi (turuncu) zemininde alt yarım küre ve X'in sol oku beyaz olur
 *  - 'mono-light': negatif tek renk beyaz
 *  - 'mono-dark': pozitif tek renk koyu
 */

const BRAND_LABEL = {
  short: 'Mundoimex',
  titled: 'Mundoimex Global Lojistik ve Dış Ticaret A.Ş.',
};

function resolveColors(surface) {
  const accent = 'var(--lojistik)';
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
export function Emblem({ size = 64, surface = 'auto', spin = false, title, className = '' }) {
  const colors = resolveColors(surface);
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
 * Kurumsal yazı logosu (`MUNDOiMEX`).
 * `size`: ana logonun piksel yüksekliğidir (`withTitle` açıldığında ana logo boyu korunur, ünvan altına eklenir).
 */
export function Wordmark({
  withTitle = false,
  surface = 'auto',
  size = 28,
  label,
  className = '',
}) {
  const base = WORDMARK_PATHS.mundoimex;
  const sub = withTitle ? SUBTITLE_PATHS.lojistik : null;
  const viewH = sub ? sub.titledHeight : base.height;
  const heightRatio = viewH / base.height;
  const cssHeight = typeof size === 'number' ? `${+(size * heightRatio).toFixed(2)}px` : `calc(${size} * ${heightRatio.toFixed(4)})`;
  const colors = resolveColors(surface);
  const ariaLabel = label || (withTitle ? BRAND_LABEL.titled : BRAND_LABEL.short);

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
