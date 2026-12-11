import { Emblem } from './Logo.jsx';

/** Logonun yörünge görseli: dönen kurumsal amblem ve iki elips yörünge halkası. */
export function Orbit() {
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
    </div>
  );
}
