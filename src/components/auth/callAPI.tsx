'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import { setAppKey } from '@/redux/reducers/app-slice'
import { useSession } from 'next-auth/react'

interface Props {}

const CallAPI = ({}: Props) => {
  const { data: session, status } = useSession()

  // Redux
  const dispatch = useDispatch()
  const { appKey } = useSelector((state: RootState) => state.app)

  const registerToStripe = async (email: string) => {
    const result = await fetch(`${process.env.NEXT_PUBLIC_API_ADDR}/register-stripe-user`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email
      })
    })

    const customer = await result.json()

    return customer
  }

  useEffect(() => {
    if (appKey) return
    (async function () {
      try {
        const response = await fetch('/api/auth/verify')
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        const result: { access_token: string; token_type: string } = await response.json()

        dispatch(setAppKey(result.access_token))
      } catch (error) {
        console.error('Error fetching the token:', error)
      }
    })()
  }, [appKey, dispatch])

  useEffect(() => {
    if (status === 'loading' || status === 'unauthenticated') return

    ;(async function () {
      if (!session?.user?.email) return
      await registerToStripe(session?.user?.email)
    })()
  }, [status, session?.user?.email])

  return null
}

export default CallAPI
