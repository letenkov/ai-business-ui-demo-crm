export type Client = Readonly<{
  id: string
  name: string
  status: 'Активен'
  contact?: string
}>

const clients: readonly Client[] = [
  { id: 'sever', name: 'Студия Север', status: 'Активен' },
  { id: 'parus', name: 'Бюро Парус', status: 'Активен', contact: 'Анна К.' },
  { id: 'vector', name: 'Группа Вектор', status: 'Активен' },
]

export function searchClients(query: string): readonly Client[] {
  const term = query.trim().toLowerCase()
  return clients.filter(client => client.name.toLowerCase().includes(term))
}

export function findClient(results: readonly Client[], id: string | null) {
  return results.find(client => client.id === id)
}
