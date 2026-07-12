import { simulateRequest } from './delay'
import type { ContactResult, RequestOptions } from './types'

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function submitContact(
  data: FormData,
  options?: RequestOptions,
): Promise<ContactResult> {
  try {
    await simulateRequest({ failRate: 0, ...options }, 900)
  } catch {
    return { ok: false, error: 'No se pudo enviar. Probá de nuevo.' }
  }

  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  if (!name) {
    return { ok: false, error: 'El nombre es obligatorio.' }
  }

  if (!email || !isValidEmail(email)) {
    return { ok: false, error: 'Ingresá un email válido.' }
  }

  if (!message) {
    return { ok: false, error: 'El mensaje es obligatorio.' }
  }

  return {
    ok: true,
    message: `Gracias, ${name}. Te respondemos a ${email}.`,
  }
}
