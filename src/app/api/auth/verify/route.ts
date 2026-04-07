import { auth } from '@/auth'
import { NextResponse as res } from 'next/server'

export async function GET() {
  const session = await auth()

  if (!session || !session.user?.id) return res.json({ error: 'Not authenticated' }, { status: 403 })
  const data = new URLSearchParams()
  data.append('grant_type', 'password')
  data.append('username', session.user.id)
  data.append('password', process.env.API_PASSWORD || '')

  const options = {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: data
  }

  try {
    const response = await fetch(
      `${process.env.SCRIBE_API_URL}/token`,
      options
    )
    const result = await response.json()

    if(!response.ok){
      throw new Error(result?.detail || 'something went wrong')
    }
    
    return res.json(result)
  } catch (err) {
    return res.json({ error: 'Internal server error' }, { status: 500 })
  }
}
