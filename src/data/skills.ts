// Categorias de skills do Ayato. Exibidas como chips agrupados por categoria
// (sem nível numérico — proficiência arbitrária não agrega num portfolio sênior).

export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Offensive / Recon',
    skills: ['nmap', 'nikto', 'gobuster', 'sqlmap', 'hydra', 'Burp Suite'],
  },
  {
    title: 'Scripting / Dev',
    skills: ['Python', 'Bash', 'Scapy', 'Flask'],
  },
  {
    title: 'Sistema / Infra',
    skills: ['Arch Linux', 'CachyOS', 'Hyprland', 'QEMU/KVM'],
  },
  {
    title: 'Blue Team / SIEM',
    skills: ['OSINT', 'log analysis', 'threat hunting', 'lab-siem'],
  },
]
