import { WORDMARK_PATHS } from './logoPaths.js';
import { company } from '../data/content.js';

/*
 * Telefonun son dört hanesi (4639) tuş takımında İ-M-E-X'e denk gelir.
 * Kartvizitteki gibi bu hanelerin üstünde logodaki "iMEX" harfleri durur.
 * Harfler resmi logo vektöründen kırpılır (viewBox yalnızca iMEX bölgesini gösterir).
 */
const W = WORDMARK_PATHS.mundoimex;
const IMEX_VIEWBOX = `548 0 ${(W.width - 548).toFixed(2)} ${W.height}`;

function ImexMark() {
  return (
    <svg className="imex-num__mark" viewBox={IMEX_VIEWBOX} aria-hidden="true">
      <path fill="currentColor" d={W.ink} />
      <path fill="var(--lojistik)" d={W.xLeft} />
    </svg>
  );
}

export const phoneHref = `tel:${company.phone.replace(/\s/g, '')}`;

/**
 * Telefon numarasını iMEX işaretiyle yazar.
 * `float`: işaret satır yüksekliğini büyütmeden hanelerin üstüne taşar (buton içinde kullanılır).
 */
export function PhoneNumber({ float = false }) {
  const parts = company.phone.split(' ');
  const last = parts.pop();
  return (
    <span className="phone-num">
      {parts.join(' ')}{' '}
      <span className={`imex-num ${float ? 'imex-num--float' : ''}`}>
        <ImexMark />
        {last}
      </span>
    </span>
  );
}
