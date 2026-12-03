export interface ContactMessage {
  name: string
  email: string
  subject: string
  message: string
}

function getEndpoint() {
  const configured = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
  if (!configured) return

  try {
    const url = new URL(configured, window.location.origin)
    if (!url.username && !url.password && (url.protocol === 'https:' || url.origin === window.location.origin)) {
      return url.href
    }
  } catch {
    return
  }
}

export const contactEndpoint = getEndpoint()

export async function sendContactMessage(endpoint: string, message: ContactMessage) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error('Contact request failed.')

  const result: { success?: boolean } = await response.json()
  if (result.success !== true) throw new Error('Delivery was not confirmed.')
}
