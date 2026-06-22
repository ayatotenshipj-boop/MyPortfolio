// Timeline de certificações. status controla a cor/label do marcador.

export type CertStatus = 'progress' | 'next' | 'future'

export interface Cert {
  status: CertStatus
  label: string
  name: string
}

export const statusLabels: Record<CertStatus, string> = {
  progress: 'Em progresso',
  next: 'Próximo',
  future: 'Futuro',
}

export const certifications: Cert[] = [
  { status: 'progress', label: statusLabels.progress, name: 'TryHackMe SOC Level 1' },
  { status: 'next', label: statusLabels.next, name: 'SAL1 (Security Analytics)' },
  { status: 'future', label: statusLabels.future, name: 'CompTIA Security+' },
]
