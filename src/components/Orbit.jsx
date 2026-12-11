import { Emblem } from './Logo.jsx';
import { Icon } from './Icons.jsx';

/**
 * Logonun yörünge görseli: dönen kurumsal amblem, iki elips yörünge ve isteğe bağlı köşe etiketleri.
 * `chips` verilmezse (ör. Hakkımızda) yalnızca dönen amblem ve yörünge halkaları gösterilir.
 */
export function Orbit({ chips = [] }) {
  const slots = ['a', 'b', 'c', 'd'];
  return (
    <div className="orbit" aria-hidden="true">
      <svg className="orbit__ring orbit__ring--a" viewBox="0 0 400 400">
        <ellipse
          cx="200"
          cy="200"
          rx="190"
          ry="84"
          transform="rotate(-20 200 200)"
          fill="none"
          stroke="rgba(255,255,255,.22)"
          strokeWidth="1.5"
        />
      </svg>
      <svg className="orbit__ring orbit__ring--b" viewBox="0 0 400 400">
        <ellipse
          cx="200"
          cy="200"
          rx="170"
          ry="64"
          transform="rotate(24 200 200)"
          fill="none"
          stroke="var(--turkuaz)"
          strokeOpacity=".6"
          strokeWidth="1.5"
          strokeDasharray="2 8"
        />
      </svg>
      <div className="orbit__core">
        <Emblem size={320} spin />
      </div>
      {chips.map((c, n) => (
        <span key={c.label} className={`orbit__chip orbit__chip--${slots[n]}`}>
          <Icon name={c.icon} size={18} /> {c.label}
        </span>
      ))}
    </div>
  );
}
