import { users } from './db'
import { simulateRequest } from './delay'
import type { RequestOptions, User } from './types'

const userPromiseCache = new Map<string, Promise<User>>()

export async function listUsers(
  options?: RequestOptions,
): Promise<User[]> {
  await simulateRequest(options, 500)
  return [...users]
}

async function fetchUser(
  id: string,
  options?: RequestOptions,
): Promise<User> {
  await simulateRequest(options, 800)

  const user = users.find((entry) => entry.id === id)
  if (!user) {
    throw new Error(`User not found: ${id}`)
  }

  return { ...user }
}

/**
 * Returns a stable Promise per user id so `use(getUser(id))` does not
 * re-suspend on every render. Pass `options` to bypass the cache.
 */
export function getUser(
  id: string,
  options?: RequestOptions,
): Promise<User> {
  if (options) {
    return fetchUser(id, options)
  }

  const cached = userPromiseCache.get(id)
  if (cached) {
    return cached
  }

  const promise = fetchUser(id).catch((error: unknown) => {
    userPromiseCache.delete(id)
    throw error
  })

  userPromiseCache.set(id, promise)
  return promise
}
