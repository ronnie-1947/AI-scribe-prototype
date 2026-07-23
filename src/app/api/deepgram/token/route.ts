import { auth } from '@/auth'
import { createClient } from '@deepgram/sdk'
import { NextResponse as res } from 'next/server'

// Mints a short-lived Deepgram token (JWT, ~30s TTL) so the raw DEEPGRAM_API_KEY
// never reaches the browser. The TTL only needs to cover the WebSocket handshake —
// the live connection stays open after the token expires.
export async function GET() {
  const session = await auth()

  if (!session || !session.user?.id) {
    return res.json({ error: 'Not authenticated' }, { status: 403 })
  }

  const apiKey = process.env.DEEPGRAM_API_KEY
  if (!apiKey) {
    return res.json({ error: 'Deepgram is not configured' }, { status: 500 })
  }

  const deepgram = createClient(apiKey)
  const { result, error } = await deepgram.auth.grantToken()

  if (error || !result) {
    console.error('Failed to grant Deepgram token: ', error)
    return res.json({ error: 'Could not grant Deepgram token' }, { status: 502 })
  }

  return res.json(result, { headers: { 'Cache-Control': 'no-store' } })
}
