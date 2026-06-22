import { useEffect, useRef } from 'react'
import { useTerminal } from '../../hooks/useTerminal'
import './Terminal.css'

/** Terminal interativo semi-real do Hero. Comandos em data/terminal-commands.ts. */
export default function Terminal() {
  const { lines, input, setInput, submit, recall, prompt } = useTerminal()
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  // Mantém o scroll no fim conforme a saída aparece.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [lines])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp') {
      e.preventDefault()
      recall('up')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      recall('down')
    }
  }

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal__bar">
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__title">{prompt}</span>
      </div>

      <div className="terminal__body" ref={bodyRef}>
        <p className="terminal__boot">// sessão iniciada · visitante conectado</p>
        <p className="terminal__hint">
          digite <span className="terminal__kbd">help</span> ou{' '}
          <span className="terminal__kbd">visitante</span> para começar.
        </p>

        {lines.map((line) =>
          line.kind === 'input' ? (
            <div className="terminal__line" key={line.id}>
              <span className="terminal__prompt">{prompt}</span>
              <span>{line.text}</span>
            </div>
          ) : (
            <div className="terminal__line terminal__line--out" key={line.id}>
              <span>{line.text}</span>
            </div>
          ),
        )}

        <div className="terminal__line terminal__input">
          <span className="terminal__prompt">{prompt}</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="terminal"
            // Sem autoFocus: evita abrir teclado no mobile e pular o scroll no load.
            // Foco acontece no clique do terminal (onClick acima).
            // Largura acompanha o texto → cursor-bloco fica colado ao
            // último caractere digitado (caret per-char), não no fim da linha.
            style={{ width: `${Math.max(input.length, 1)}ch` }}
          />
          <span className="terminal__cursor" />
        </div>
      </div>
    </div>
  )
}
