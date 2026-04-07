'use server'

import { auth } from '@/auth'
import { db } from '@/db'
import { z } from 'zod'
import { Language } from '@prisma/client'
import { redirect } from 'next/navigation'


const templateSchema = z.object({
  template: z
    .string()
    .min(20)
    .regex(/^[a-zA-Z\d\s\-.,:!@#$%^&*()<>]*$/, {
      message: 'Input is invalid. Only alphabets, spaces, dashes and special characters allowed'
    }),
  name: z
    .string()
    .min(2)
    .max(20)
    .regex(/^[a-zA-Z\d ]+$/, {
      message: 'Please use only letters numbers and spaces.'
    }),
  lang: z.enum([Language.en, Language.fr_CA])
})

interface FormState {
  errors: {
    name?: string[]
    language?: string[]
    template?: string[]
    _form?: string[]
  }
}

export async function createTemplate(formState: FormState, formData: FormData): Promise<FormState> {
  const session = await auth()
  
  try {
    if (!session?.user || !session.user.id) return { errors: { _form: ['You must be logged in.'] } }
    
    // Retrive data from formData
    const name = formData.get('name')
    const template = formData.get('template')
    const lang = formData.get('language')
    
    // Parse data
    const parsedData = templateSchema.safeParse({ name, template, lang })
    if (!parsedData.success) {
      return { errors: parsedData.error.flatten().fieldErrors }
    }
    
    // Save to database
    await db.template.create({
      data: {
        name: parsedData.data.name,
        language: parsedData.data.lang,
        type: 'user',
        templateText: parsedData.data.template,
        userId: session.user.id
      }
    })
    
  } catch (error) {
    return { errors: { _form: ['Something went wrong. Please try again.'] } }
  }

  redirect('/settings')
}
