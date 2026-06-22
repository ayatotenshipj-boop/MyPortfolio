// Projetos do portfolio. Editar URLs reais dos repositórios aqui quando definidas.

export interface Project {
  id: string
  name: string
  language: string
  description: string
  tags: string[]
  link: string
}

const GITHUB = 'https://github.com/ayatotenshipj-boop'

export const projects: Project[] = [
  {
    id: '01',
    name: 'CipherSec',
    language: 'Python',
    description: 'Toolkit de criptografia e análise.',
    tags: ['crypto', 'cli'],
    link: `${GITHUB}/CipherSec`,
  },
  {
    id: '02',
    name: 'lab-siem',
    language: 'Python/Flask',
    description: 'App vulnerável + monitor SIEM em terminal.',
    tags: ['siem', 'blue-team'],
    link: `${GITHUB}/lab-siem`,
  },
  {
    id: '03',
    name: 'horizon.py',
    language: 'Python',
    description: 'TUI wrapping hping3 e scapy para testes de rede.',
    tags: ['scapy', 'tui', 'network'],
    link: `${GITHUB}/horizon.py`,
  },
  {
    id: '04',
    name: 'Kairos',
    language: 'Python',
    description:
      'App desktop ADHD/ASD-adapted para estudo com pipeline PDF/YouTube → Obsidian.',
    tags: ['pyside6', 'llm', 'desktop'],
    link: `${GITHUB}/Kairos`,
  },
]
