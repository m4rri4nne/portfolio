// Ornamentos do tema: flor, leque e cabeçalho de seção.
// <Sprites /> precisa ser renderizado uma vez (App) para <Flower /> funcionar.

export function Sprites() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="flw" viewBox="0 0 40 40">
          <g fill="currentColor">
            {[0, 72, 144, 216, 288].map(a => (
              <ellipse key={a} cx="20" cy="9" rx="6" ry="9" transform={`rotate(${a} 20 20)`} />
            ))}
          </g>
          <circle cx="20" cy="20" r="3.5" fill="#fff" opacity=".85" />
        </symbol>
      </defs>
    </svg>
  )
}

export function Flower({ size = 24, className = '', style }) {
  return (
    <svg width={size} height={size} className={className} style={style} aria-hidden="true">
      <use href="#flw" />
    </svg>
  )
}

// As cores vêm das variáveis CSS do contexto onde o leque é usado (ex.: #about é rosa).
export function Fan() {
  return (
    <svg className="fan-svg" viewBox="0 0 320 300" aria-hidden="true">
      <defs>
        <linearGradient id="fan-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--pale)' }} />
          <stop offset=".5" style={{ stopColor: 'var(--p2)' }} />
          <stop offset="1" style={{ stopColor: 'var(--p3)' }} />
        </linearGradient>
      </defs>
      <g transform="translate(160 215)">
        <path d="M0 0 L-140 -125 A188 188 0 0 1 140 -125 Z" fill="url(#fan-grad)" opacity=".96" />
        <path d="M0 0L-140 -125M0 0L-105 -153M0 0L-70 -172M0 0L-35 -184M0 0L0 -188M0 0L35 -184M0 0L70 -172M0 0L105 -153M0 0L140 -125" style={{ stroke: 'var(--p4)' }} strokeWidth="2" opacity=".7" />
        <path d="M-140 -125 A188 188 0 0 1 140 -125" fill="none" style={{ stroke: 'var(--pale)' }} strokeWidth="3" opacity=".85" />
        {/* galho florido */}
        <path d="M-110 -70 Q-60 -110 -10 -120 T70 -150" fill="none" style={{ stroke: 'var(--p4)' }} strokeWidth="3" strokeLinecap="round" opacity=".8" />
        <g style={{ fill: 'var(--pale)' }} opacity=".9">
          {[[-92, -88], [-60, -108], [-28, -116], [8, -124], [44, -138], [66, -150]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.5 + (i % 3) * 0.12})`}>
              {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="0" cy="-7" rx="4.5" ry="7" transform={`rotate(${a})`} />)}
            </g>
          ))}
        </g>
        <circle r="10" style={{ fill: 'var(--p4)' }} />
        {/* borla */}
        <path d="M0 10 V44" style={{ stroke: 'var(--soft)' }} strokeWidth="2" />
        <circle cy="48" r="5" style={{ fill: 'var(--p1)' }} />
        <path d="M0 52 l-9 38 h18z" style={{ fill: 'var(--p2)' }} />
        <path d="M-5 56 l-3 34M0 56 v36M5 56 l3 34" style={{ stroke: 'var(--pale)' }} strokeWidth="1" opacity=".7" />
      </g>
    </svg>
  )
}

export function SectionHead({ eyebrow, title }) {
  return (
    <div className="title">
      <h2><Flower size={26} />{title}<Flower size={26} /></h2>
      <p>{eyebrow}</p>
    </div>
  )
}
