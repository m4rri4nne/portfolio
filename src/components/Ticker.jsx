const ICONS = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const TECH = [
  { name: 'Node.js', icon: 'nodejs/nodejs-plain' },
  { name: 'TypeScript', icon: 'typescript/typescript-plain' },
  { name: '.NET', icon: 'dotnetcore/dotnetcore-plain' },
  { name: 'C#', icon: 'csharp/csharp-plain' },
  { name: 'Playwright', icon: 'playwright/playwright-plain' },
  { name: 'AWS', icon: 'amazonwebservices/amazonwebservices-plain' },
  { name: 'CI/CD', icon: 'githubactions/githubactions-plain' },
  { name: 'PostgreSQL', icon: 'postgresql/postgresql-plain' },
]

export default function Ticker() {
  const items = [...TECH, ...TECH]
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {items.map((tech, i) => (
          <span key={i}>
            <img src={`${ICONS}/${tech.icon}.svg`} alt="" loading="lazy" />
            {tech.name}
          </span>
        ))}
      </div>
    </div>
  )
}
