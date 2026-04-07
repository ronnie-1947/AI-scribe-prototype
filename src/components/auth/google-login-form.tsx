import { Button } from '@nextui-org/button'
import React from 'react'
import { IconGoogle } from '../ui/icons'
import { signIn_via_google } from '@/actions/auth'

function GoogleLoginForm() {
  return (
    <form action={signIn_via_google}>
      <Button type='submit' color="primary" fullWidth className="capitalize">
        <IconGoogle className="h-10" />
        Google
      </Button>
    </form>
  )
}

export default GoogleLoginForm
