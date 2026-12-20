import { useLayoutEffect, useRef } from 'react'
import { Button, EmptyState, Field, Input, Panel, StatusBadge } from '@letenkov/ai-business-ui'
import { findClient, searchClients } from '../adapters/clients'
import './ClientDirectory.css'

type Props = {
  query: string
  selectedId: string | null
  onSearch: (value: string) => void
  onSelect: (id: string | null) => void
}

export function ClientDirectory({ query, selectedId, onSearch, onSelect }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const focusRequested = useRef(false)
  const results = searchClients(query)
  const selected = findClient(results, selectedId)

  // A remount after visiting About must not steal focus from navigation.
  useLayoutEffect(() => {
    if (selected && focusRequested.current) heading.current?.focus()
    focusRequested.current = false
  }, [selected])

  function showCard(id: string) {
    if (selectedId === id) heading.current?.focus()
    else {
      focusRequested.current = true
      onSelect(id)
    }
  }

  function goBack() {
    onSelect(null)
    const button = opener.current
    if (button?.isConnected && !button.disabled) button.focus()
    else input.current?.focus()
  }

  return (
    <>
      <Panel title="Поиск" actions={
        <Button variant="secondary" onClick={() => {
          onSearch('')
          input.current?.focus()
        }}>Очистить</Button>
      }>
        <Field label="Название клиента">
          {control => <Input {...control} ref={input} value={query} placeholder="Например, Парус"
            onChange={event => onSearch(event.target.value)} />}
        </Field>
        <p className="result-count" role="status">Найдено клиентов: {results.length}</p>
        {results.length ? (
          <ul className="client-list">
            {results.map(client => (
              <li key={client.id}>
                <Button variant={selectedId === client.id ? 'primary' : 'secondary'}
                  aria-expanded={selectedId === client.id}
                  ref={selectedId === client.id ? opener : undefined}
                  onClick={() => showCard(client.id)}>
                  {client.name}
                </Button>
                <StatusBadge tone="success" text={client.status} />
              </li>
            ))}
          </ul>
        ) : <EmptyState title="Совпадений нет" />}
      </Panel>
      {selected && (
        <section className="client-card" aria-labelledby="client-name">
          <h2 id="client-name" ref={heading} tabIndex={-1}>{selected.name}</h2>
          {selected.contact && <p>Контакт · {selected.contact}</p>}
          <Button onClick={goBack}>Назад к списку</Button>
        </section>
      )}
    </>
  )
}
