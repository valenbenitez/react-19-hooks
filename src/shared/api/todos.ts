import { nextTodoId, todos } from './db'
import { simulateRequest } from './delay'
import type { RequestOptions, Todo } from './types'

export async function listTodos(
  options?: RequestOptions,
): Promise<Todo[]> {
  await simulateRequest(options, 500)
  return todos.map((todo) => ({ ...todo }))
}

export async function addTodo(
  title: string,
  options?: RequestOptions,
): Promise<Todo> {
  const trimmed = title.trim()
  if (!trimmed) {
    throw new Error('El título no puede estar vacío.')
  }

  // Default ~20% fail rate so useOptimistic demos can practice rollback.
  await simulateRequest({ failRate: 0.2, ...options }, 800)

  const todo: Todo = {
    id: nextTodoId(),
    title: trimmed,
    completed: false,
  }

  todos.push(todo)
  return { ...todo }
}

export async function toggleTodo(
  id: string,
  options?: RequestOptions,
): Promise<Todo> {
  await simulateRequest({ failRate: 0.15, ...options }, 600)

  const todo = todos.find((entry) => entry.id === id)
  if (!todo) {
    throw new Error(`Todo not found: ${id}`)
  }

  todo.completed = !todo.completed
  return { ...todo }
}
