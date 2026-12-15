// Career entries, newest first. `start`/`end` are 'YYYY-MM'; omit `end` for the current job.
// Source: the CV in public/alicia_depaula.pdf.
const BR_REMOTE = { pt: 'Brasil · Remoto', en: 'Brazil · Remote', fr: 'Brésil · À distance' }
const PT_HYBRID = { pt: 'Portugal · Híbrido', en: 'Portugal · Hybrid', fr: 'Portugal · Hybride' }

const QA_STACK = ['C#', 'TypeScript', 'NUnit', 'Playwright', 'Postman', 'JIRA Zephyr', 'PostgreSQL', 'SQL Server', 'ElasticSearch']

export const career = [
  {
    company: 'Enhesa',
    role: { pt: 'Senior QA Engineer', en: 'Senior QA Engineer', fr: 'Senior QA Engineer' },
    start: '2024-03',
    location: PT_HYBRID,
    highlights: [
      {
        pt: 'Estratégia de testes automatizados para aplicações web e APIs',
        en: 'Automated testing strategy for web applications and APIs',
        fr: 'Stratégie de tests automatisés pour applications web et API',
      },
      {
        pt: 'Suítes de teste em C#, TypeScript, NUnit e Playwright, integradas ao CI/CD',
        en: 'Test suites in C#, TypeScript, NUnit and Playwright, wired into CI/CD',
        fr: 'Suites de tests en C#, TypeScript, NUnit et Playwright, intégrées au CI/CD',
      },
      {
        pt: 'Métricas de qualidade para guiar a melhoria contínua do ciclo de desenvolvimento',
        en: 'Quality metrics to drive continuous improvement across the SDLC',
        fr: 'Métriques qualité pour piloter l’amélioration continue du cycle de développement',
      },
    ],
    stack: QA_STACK,
  },
  {
    company: 'Kwan',
    role: { pt: 'QA Engineer', en: 'QA Engineer', fr: 'QA Engineer' },
    start: '2022-09',
    end: '2024-03',
    location: PT_HYBRID,
    highlights: [
      {
        pt: 'Alocada como QA no cliente Enhesa',
        en: 'Embedded as QA at the client Enhesa',
        fr: 'Détachée comme QA chez le client Enhesa',
      },
      {
        pt: 'Planos de teste funcionais e não funcionais, com testes manuais e automatizados',
        en: 'Functional and non-functional test plans, with manual and automated testing',
        fr: 'Plans de test fonctionnels et non fonctionnels, avec tests manuels et automatisés',
      },
    ],
    stack: QA_STACK,
  },
  {
    company: 'CI&T',
    role: { pt: 'QA Analyst', en: 'QA Analyst', fr: 'QA Analyst' },
    start: '2022-01',
    end: '2023-03',
    location: BR_REMOTE,
    highlights: [
      {
        pt: 'Estratégia de testes para APIs e front-ends de e-commerce',
        en: 'Test strategy for e-commerce APIs and front-ends',
        fr: 'Stratégie de tests pour API et front-ends e-commerce',
      },
      {
        pt: 'Automação com Rest Assured, Cypress e Python, e fluxos E2E das jornadas críticas',
        en: 'Automation with Rest Assured, Cypress and Python, plus E2E flows for critical journeys',
        fr: 'Automatisation avec Rest Assured, Cypress et Python, et parcours E2E critiques',
      },
    ],
    stack: ['Rest Assured', 'Cypress', 'Python', 'MongoDB'],
  },
  {
    company: 'Base2 Tecnologia',
    role: { pt: 'Desenvolvedora RPA Júnior', en: 'Junior RPA Developer', fr: 'Développeuse RPA junior' },
    start: '2020-12',
    end: '2021-04',
    location: BR_REMOTE,
    highlights: [
      {
        pt: 'Soluções de automação em Python para processos internos',
        en: 'Python automation solutions for internal business processes',
        fr: 'Solutions d’automatisation en Python pour les processus internes',
      },
    ],
    stack: ['Python'],
  },
  {
    company: 'Elogroup',
    role: { pt: 'Desenvolvedora Júnior', en: 'Junior Developer', fr: 'Développeuse junior' },
    start: '2020-01',
    end: '2020-11',
    location: BR_REMOTE,
    highlights: [
      {
        pt: 'Fluxos de RPA e chatbots para automatizar processos e atendimento',
        en: 'RPA workflows and chatbots to automate processes and support',
        fr: 'Flux RPA et chatbots pour automatiser processus et support',
      },
    ],
    stack: ['Automation Anywhere', 'IlhaSoft PUSH'],
  },
]
