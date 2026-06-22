import './Badge.css'

/** Tag/label monoespaçada para projetos e seções. */
export default function Badge({ children }: { children: string }) {
  return <span className="badge">{children}</span>
}
