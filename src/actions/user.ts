'use server'

import { auth } from '@/auth'
import { db } from '@/db'
import { comparePassword, saltAndHashPassword } from '@/lib/bcrypt'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const nameSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Try a longer name' })
    .regex(/^[a-zA-Z ]+$/, {
      message: 'Please use only letters and spaces.'
    })
})

interface updateUserFormState {
  errors: {
    name?: string[]
    _form?: string[]
  }
}

const passwordSchema = z.object({
  currentPassword: z.optional(
    z
      .string()
  ),
  password: z
    .string()
    .min(11)
    .regex(/^([A-Za-z0-9!@#$%^&*()\-_=+{};:,<.>]{11,100}$)/, {
      message: 'Must be at least 11 characters, a mix of uppercase and lowercase letters, and symbols'
    }),
  confirmPassword: z
    .string()
    .min(11)
    .regex(/^([A-Za-z0-9!@#$%^&*()\-_=+{};:,<.>]{11,100}$)/, {
      message: 'Must be at least 11 characters, a mix of uppercase and lowercase letters, and symbols'
    })
})

interface updatePasswordFormState {
  errors: {
    currentPassword?: string[]
    password?: string[]
    confirmPassword?: string[]
    _form?: string[]
  }
}

export async function updateUser(formState: updateUserFormState, formData: FormData): Promise<updateUserFormState> {
  const session = await auth()

  try {
    if (!session || !session?.user || !session.user.id) {
      return { errors: { _form: ['You must be signed in to do this'] } }
    }

    const name = formData.get('name')
    const parsedName = nameSchema.safeParse({ name })

    // Send error message if error in validation
    if (!parsedName.success) {
      return { errors: parsedName.error.flatten().fieldErrors }
    }

    await db.user.update({ where: { id: session.user.id }, data: { name: parsedName.data.name } })
  } catch (error) {
    return { errors: { _form: ['Something went wrong while updating the user'] } }
  }
  redirect('/settings')
}

export async function updatePassword(
  updatePasswordFormState: updatePasswordFormState,
  formData: FormData
): Promise<updatePasswordFormState> {
  try {
    const session = await auth()

    // If there is no user throw error
    if (!session || !session?.user || !session.user.id) {
      return { errors: { _form: ['You must be signed in to do this'] } }
    }

    // Retrrive user
    const user = await db.user.findFirst({ where: { id: session.user.id } })
    if (!user) {
      return { errors: { _form: ['User not found'] } }
    }

    // Retrive password from the form
    const currentPassword = formData.get('currentpassword')
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmpassword')

    // Get the user from database
    const parsedPassword = passwordSchema.safeParse({
      confirmPassword,
      password,
      ...(currentPassword ? { currentPassword: currentPassword } : {})
    })

    // If password is not valid then fail it
    if (!parsedPassword.success) {
      console.error(parsedPassword.error)
      return { errors: parsedPassword.error.flatten().fieldErrors }
    }
    if(parsedPassword.data.password !== parsedPassword.data.confirmPassword){
      return {errors: {_form: ['Password and Confirm Password doesn\'t match']}}
    }
    if(parsedPassword.data.password === parsedPassword.data.currentPassword){
      return {errors: {_form: ['Password and Current password can\'t be same']}}
    }

    // Verify current password
    if (parsedPassword.data.currentPassword && user?.password && parsedPassword.data.currentPassword.length > 0) {
      const verifyPassword = comparePassword(parsedPassword.data.currentPassword, user?.password)
      if (!verifyPassword) return { errors: { currentPassword: ['Wrong password'] } }
    }

    // Hash password
    const hashedPw = saltAndHashPassword(parsedPassword.data.password)

    await db.user.update({ where: { id: session.user.id }, data: { password: hashedPw } })
  } catch (error) {
    return { errors: { _form: ['Something went wrong while updating password'] } }
  }
  
  redirect(`/`)
}

export async function getUserById(userId: string) {
  return await db.user.findFirst({ where: { id: userId } })
}

export async function getUserByEmail(email: string) {
  return await db.user.findFirst({ where: { email } })
}
