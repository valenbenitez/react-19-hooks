import type { RequestOptions } from './types'

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export async function simulateRequest(
  options: RequestOptions = {},
  defaultDelayMs = 700,
): Promise<void> {
  const delayMs = options.delayMs ?? defaultDelayMs
  const failRate = options.failRate ?? 0

  await delay(delayMs)

  if (failRate > 0 && Math.random() < failRate) {
    throw new Error('Fake API error: request failed')
  }
}
