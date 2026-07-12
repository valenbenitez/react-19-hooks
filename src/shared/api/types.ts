export type User = {
  id: string
  name: string
  email: string
  avatarUrl: string
  bio: string
}

export type Todo = {
  id: string
  title: string
  completed: boolean
}

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; error: string }

export type RequestOptions = {
  /** Latency in ms. Defaults vary per endpoint. */
  delayMs?: number
  /** Probability 0–1 of failing. Default 0. */
  failRate?: number
}
