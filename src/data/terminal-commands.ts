// Conteúdo do terminal interativo do Hero.
// Editar aqui — Terminal.tsx só renderiza, não hardcode.

export const PROMPT = 'ayato@tenshi:~$'

export interface CommandResult {
  /** Linhas de saída a renderizar (efeito typewriter, uma a uma). */
  output: string[]
  /** Comando especial que limpa a tela. */
  clear?: boolean
}

const about = [
  'Sou um profissional de cybersecurity autodidata baseado em Serra, ES.',
  'Foco em Blue Team, análise de ameaças e desenvolvimento de ferramentas',
  'de segurança.',
]

const commands: Record<string, CommandResult> = {
  whoami: {
    output: ['ayato · blue team analyst · autodidata · arch linux enjoyer'],
  },
  help: {
    output: [
      'comandos disponíveis:',
      '  whoami      quem é o ayato',
      '  visitante   quem é você por aqui',
      '  ls          lista os projetos',
      '  cat about.txt   abre o sobre',
      '  contact     formas de me achar',
      '  nmap        scan de exemplo',
      '  sudo        tente seu poder',
      '  clear       limpa a tela',
    ],
  },
  visitante: {
    output: [
      'visitante@web · acesso anônimo · privilégios: leitura',
      'bem-vindo ao terminal. fique à vontade pra fuçar — `help` lista tudo.',
    ],
  },
  'ls projects': {
    output: [
      'drwxr-xr-x  ciphersec/',
      'drwxr-xr-x  lab-siem/',
      'drwxr-xr-x  horizon.py/',
      'drwxr-xr-x  kairos/',
    ],
  },
  'cat about.txt': { output: about },
  contact: {
    output: [
      'email    ayatotenshipj@gmail.com',
      'discord  discord.gg/wphm8zhj',
      'github   github.com/ayatotenshipj-boop',
      'thm      tryhackme.com/p/ayatotenshipj',
    ],
  },
  'nmap -sv target': {
    output: [
      'Starting Nmap 7.94',
      'Scanning target (0.0.0.0) [1000 ports]',
      'PORT     STATE  SERVICE  VERSION',
      '22/tcp   open   ssh      OpenSSH 9.3',
      '80/tcp   open   http     nginx 1.25.1',
      '443/tcp  open   https    nginx 1.25.1',
      'Nmap done: 1 IP address (1 host up) scanned in 4.23 seconds',
    ],
  },
  sudo: {
    output: [
      'visitante não está no sudoers file. este incidente será registrado.',
      '(brincadeira — você é bem-vindo por aqui)',
    ],
  },
  clear: { output: [], clear: true },
}

// Aliases — tolerar variações comuns.
const aliases: Record<string, string> = {
  ls: 'ls projects',
  nmap: 'nmap -sv target',
  'nmap -sv': 'nmap -sv target',
  contato: 'contact',
  visitor: 'visitante',
  about: 'cat about.txt',
  'cat about': 'cat about.txt',
  'sudo su': 'sudo',
}

/** Resolve um comando digitado para sua saída. */
export function runCommand(raw: string): CommandResult {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return { output: [] }

  const resolved = commands[cmd] ?? commands[aliases[cmd] ?? '']
  if (resolved) return resolved

  return { output: [`comando não encontrado: ${cmd}. tente: help`] }
}
