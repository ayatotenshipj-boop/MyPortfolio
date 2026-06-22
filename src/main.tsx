import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/globals.css'
import App from './App.tsx'

// Entrada/refresh sempre começa no topo (Hero), nunca preso no meio/"Sobre".
// 1) impede o browser de restaurar a rolagem antiga;
// 2) remove qualquer #hash herdado (ex. #about) que faria pular pra seção;
// 3) força o topo de forma instantânea (sem a animação smooth do CSS).
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search)
}
const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
toTop()
window.addEventListener('load', toTop)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
