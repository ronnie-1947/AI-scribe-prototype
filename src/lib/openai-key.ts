// Client-side store for a user-supplied OpenAI API key.
//
// This is a free portfolio demo, so we don't ship a paid OpenAI key. Instead each
// user pastes their own key. We deliberately keep it ONLY in the browser's local
// storage, never in our database, and expire it after a short window.

const STORAGE_KEY = 'scribe.openai_key'

export const OPENAI_KEY_TTL_DAYS = 7
const TTL_MS = OPENAI_KEY_TTL_DAYS * 24 * 60 * 60 * 1000

interface StoredKey {
  key: string
  expiresAt: number
}

// Loose sanity check — real keys start with "sk-". We don't validate further here;
// the backend surfaces auth/quota errors from OpenAI itself.
export function isValidKeyShape(key: string): boolean {
  return /^sk-[A-Za-z0-9_-]{20,}$/.test(key.trim())
}

export function getOpenAIKey(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredKey
    if (!parsed?.key || !parsed?.expiresAt || Date.now() > parsed.expiresAt) {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return parsed.key
  } catch {
    return null
  }
}

export function getOpenAIKeyExpiry(): number | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredKey
    return parsed?.expiresAt ?? null
  } catch {
    return null
  }
}

export function setOpenAIKey(key: string): void {
  if (typeof window === 'undefined') return
  const value: StoredKey = { key: key.trim(), expiresAt: Date.now() + TTL_MS }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}

export function clearOpenAIKey(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(STORAGE_KEY)
}
