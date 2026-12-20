import { useState } from 'react'
import { AppShell, Brand, Button, PageHeader, Panel } from '@letenkov/ai-business-ui'
import { themes } from './theme/config'
import { ClientDirectory } from './screens/ClientDirectory'

const menu = [
  { id: 'clients', label: 'Клиенты' },
  { id: 'about', label: 'О проекте' },
] as const

export function App() {
  const [page, navigate] = useState<typeof menu[number]['id']>('clients')
  const [theme, setTheme] = useState<typeof themes[number]>(themes[0])
  const [query, setQuery] = useState('')
  const [selectedId, select] = useState<string | null>(null)
  const nextTheme = theme === themes[0] ? themes[1] : themes[0]

  function search(value: string) {
    setQuery(value)
    select(null)
  }

  return (
    <div className="abu-theme" data-theme={theme}>
      <AppShell brand={<Brand name="CRM" />} navigation={menu} activeId={page} onNavigate={navigate}>
        <PageHeader
          title={menu.find(item => item.id === page)!.label}
          subtitle={page === 'clients' ? 'Выберите клиента, чтобы посмотреть контакт.' : undefined}
          actions={<Button variant="secondary" onClick={() => setTheme(nextTheme)}>
            Включить тему {nextTheme}
          </Button>}
        />
        {page === 'clients' ? (
          <ClientDirectory query={query} selectedId={selectedId} onSearch={search} onSelect={select} />
        ) : (
          <Panel title="CRM · Карточка клиента">
            <p>Демо поиска и просмотра карточки с клавиатуры. Все данные синтетические.</p>
            <p>Запрос и выбор хранятся в памяти страницы до перезагрузки.</p>
            <a className="release-link" href="https://github.com/letenkov/ai-business-ui/releases/tag/v1.0.0">
              AI Business UI 1.0.0 на GitHub
            </a>
          </Panel>
        )}
      </AppShell>
    </div>
  )
}
