'use server'

import * as auth from '@/auth'
import { db } from '@/db'
import { comparePassword, saltAndHashPassword } from '@/lib/bcrypt'
import { redirect } from 'next/navigation'
import { getUserByEmail } from './user'

interface LoginFormState {
  errors: {
    email?: string[]
    password?: string[]
    _form?: string[]
  }
}
interface SignUpFormState {
  errors: {
    name?: string[]
    email?: string[]
    password?: string[]
    confirmPassword?: string[]
    _form?: string[]
  }
}

export const registerToStripe = async (email: string) => {  
  const result = await fetch(`${process.env.NEXT_PUBLIC_API_ADDR}/register-user`, {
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

export async function signIn_via_google() {
  await auth.signIn('google', { redirectTo: '/' })
}

export async function signIn_via_credentials(formState: LoginFormState, formData: FormData): Promise<LoginFormState> {
  try {
    const email = formData.get('email')
    const password = formData.get('password')

    const parsedCredentials = auth.credentialSchema.safeParse({ email, password })
    if (!parsedCredentials.success || !email) {
      console.error(parsedCredentials.error)
      return { errors: { _form: ['Invalid credentials. Please try again.'] } }
    }

    // logic to verify if user exists
    const user = await getUserByEmail(parsedCredentials.data.email)
    if (!user || !user?.password) {
      return { errors: { _form: ['Incorrect email or password'] } }
    }

    const verifyPassword = comparePassword(parsedCredentials.data.password, user.password)
    if (!verifyPassword) return { errors: { _form: ['Incorrect email or password'] } }

    await auth.signIn('credentials', {
      email,
      password,
      redirect: false
    })
  } catch (error) {
    if (error instanceof Error) return { errors: { _form: [error.message] } }
    return { errors: { _form: ['Something went wrong'] } }
  }

  redirect('/')
}

export async function signUp_via_credentials(formState: LoginFormState, formData: FormData): Promise<SignUpFormState> {
  try {
    const name = formData.get('name')
    const email = formData.get('email')
    const password = formData.get('password')
    const confirmPassword = formData.get('confirm_password')

    // ======= FORM VALIDATION ======= //
    const {
      data: userData,
      success,
      error
    } = auth.credentialSchema.safeParse({ name, email, password, confirmPassword })

    // Check with zod
    if (!success) return { errors: error.flatten().fieldErrors }

    // Check if password and confirmPassword are equal
    if (userData.password !== userData.confirmPassword)
      return { errors: { confirmPassword: ['Password and confirm password are not same'] } }

    // Check if email already exists
    const existingUser = await db.user.findFirst({ where: { email: userData?.email } })
    if (existingUser) return { errors: { _form: ['User already exist, try logging in.'] } }

    // ======= ======== ======= ======= //

    // Hash the password
    const hashedPw = saltAndHashPassword(userData.password)

    // Create user
    const user = await db.user.create({
      data: { email: userData.email, name: userData.name, password: hashedPw, emailVerified: false }
    })

    // Register user to stripe
    await registerToStripe(userData.email)

    await auth.signIn('credentials', {
      email: user.email,
      password: userData.password,
      redirect: false
    })
  } catch (error) {
    if (error instanceof Error) {
      return { errors: { _form: ['Something went wrong!'] } }
    }
  }

  // Call sign in
  redirect('/')
}

export async function signOut() {
  return auth.signOut({ redirectTo: '/login' })
}
