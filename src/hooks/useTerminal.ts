import { useCallback, useRef, useState } from 'react'
import { runCommand, PROMPT } from '../data/terminal-commands'

export interface TerminalLine {
  id: number
  /** 'input' = eco do que o usuário digitou; 'output' = resposta. */
  kind: 'input' | 'output'
  text: string
}

/**
 * Estado do terminal interativo: linhas renderizadas, histórico de comandos
 * (navegável com ↑/↓) e saída revelada linha-a-linha (efeito typewriter).
 */
export function useTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const historyIdx = useRef<number | null>(null) // posição no histórico (↑/↓)
  const idRef = useRef(0)

  const nextId = () => ++idRef.current

  const submit = useCallback(() => {
    const raw = input
    setInput('')
    historyIdx.current = null
    if (!raw.trim()) return

    setHistory((h) => [...h, raw])
    const result = runCommand(raw)

    if (result.clear) {
      setLines([])
      return
    }

    // Eco do comando imediato; saída entra linha-a-linha com pequeno delay.
    setLines((prev) => [...prev, { id: nextId(), kind: 'input', text: raw }])
    result.output.forEach((text, i) => {
      setTimeout(() => {
        setLines((prev) => [...prev, { id: nextId(), kind: 'output', text }])
      }, 120 * (i + 1))
    })
  }, [input])

  // ↑/↓ percorrem o histórico de comandos.
  const recall = useCallback(
    (dir: 'up' | 'down') => {
      if (history.length === 0) return
      const idx = historyIdx.current
      let next: number
      if (dir === 'up') {
        next = idx === null ? history.length - 1 : Math.max(0, idx - 1)
      } else {
        if (idx === null) return
        next = Math.min(history.length - 1, idx + 1)
      }
      historyIdx.current = next
      setInput(history[next])
    },
    [history],
  )

  return { lines, input, setInput, submit, recall, prompt: PROMPT }
}
