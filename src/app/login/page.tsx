import LoginForm from '@/components/auth/login-form'
import {ThemeToggle} from '@/components/theme-toggle'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'

import Link from 'next/link'
import React from 'react'
import FormDivider from '@/components/common/form-divider'
import GoogleLoginForm from '@/components/auth/google-login-form'
import Logo from '@/components/common/logo'
import ClientOnly from '@/components/common/client-only'
import MadeByFooter from '@/components/common/made-by-footer'
import {auth} from '@/auth'
import {redirect} from 'next/navigation'

async function Login() {
  const session = await auth()
  if (session?.user) redirect('/')

  return (
    <main className="flex min-h-screen relative flex-col items-center sm:p-14 px-8 py-14">
      <span className="absolute right-5 sm:right-10 top-5">
        <ThemeToggle />
      </span>
      <div className="mb-6">
        <ClientOnly>
          <Logo width={120} height={120} alt="Logo" />
        </ClientOnly>
      </div>
      <Card className="xsm:max-w-[350px] w-full">
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl">welcome back!</CardTitle>
          <CardDescription className="text-justify">Enter your credentials to log in your account</CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm />
        </CardContent>

        <CardContent>
          <FormDivider>Or Continue with</FormDivider>
          <GoogleLoginForm />
        </CardContent>
      </Card>

      <Link href="/signup" className="flex flex-row gap-1 text-sm text-zinc-400 mt-2">
        No account yet? <div className="font-semibold underline">Sign up</div>
      </Link>

      <div className="mt-auto pt-8">
        <MadeByFooter />
      </div>
    </main>
  )
}

export default Login
