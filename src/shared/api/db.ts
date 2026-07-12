import type { Todo, User } from './types'

export const users: User[] = [
  {
    id: '1',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=ada',
    bio: 'Matemática y primera programadora.',
  },
  {
    id: '2',
    name: 'Alan Turing',
    email: 'alan@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=alan',
    bio: 'Pionero de la computación y la IA.',
  },
  {
    id: '3',
    name: 'Grace Hopper',
    email: 'grace@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=grace',
    bio: 'Almirante y creadora del primer compilador.',
  },
]

export const todos: Todo[] = [
  { id: 't1', title: 'Leer docs de React 19', completed: true },
  { id: 't2', title: 'Probar el hook use', completed: false },
  { id: 't3', title: 'Armar form con Actions', completed: false },
]

let todoSeq = todos.length + 1

export function nextTodoId(): string {
  const id = `t${todoSeq}`
  todoSeq += 1
  return id
}
