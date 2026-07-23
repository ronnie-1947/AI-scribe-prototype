'use server'

import { auth } from '@/auth'
import { db } from '@/db'
import { getRecordingUsage } from '@/lib/demo-limit'
import { Language, Consultation } from '@prisma/client'
import dayjs from 'dayjs'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import uniqid from 'uniqid'

const createConsultationSchema = z.object({
  transcript: z.string().min(200),
  lang: z.enum([Language.en, Language.fr_CA]),
  template: z.optional(z.string()),
  petowner: z.optional(
    z
      .string()
      .min(2)
      .regex(/^[\w\s]+$/, { message: 'Must be alphabetic or spaces' })
      .trim()
  ),
  petownerEmail: z.optional(z.string().email()),
  petType: z.optional(z.string().min(2))
})

interface CreateConsultationFormState {
  errors: {
    _form?: string[]
  }
}

export async function createConsultation(
  transcript: string,
  lang: string = Language.en,
  template: string,
  petowner?: string,
  petownerEmail?: string,
  petType?: string
): Promise<CreateConsultationFormState> {
  const session = await auth()

  if (!session || !session?.user || !session.user.id) {
    return { errors: { _form: ['You must be signed in to do this'] } }
  }

  const usage = await getRecordingUsage(session.user.id)
  if (usage.reached) {
    return {
      errors: {
        _form: [
          'Demo limit reached',
          `You've used all ${usage.limit} recordings included in this demo. Delete a consultation to free one up.`
        ]
      }
    }
  }

  const zodRes = createConsultationSchema.safeParse({ transcript, lang, template, petowner, petownerEmail, petType })
  if (zodRes.error?.flatten().fieldErrors.transcript)
    return {
      errors: {
        _form: [
          'Transcript Too Short!',
          'Transcript too short to generate a meaningful note. Keep recording to add more context.'
        ]
      }
    }
  if (!zodRes.success)
    return {
      errors: {
        _form: [
          'Something went wrong!',
          'We apologize. Something is wrong with the provided data. Please try resubmitting it.'
        ]
      }
    }

  const templateDB = await db.template.findFirst({ where: { id: template } })
  let consultationDB: Consultation

  try {
    consultationDB = await db.consultation.create({
      data: {
        id: uniqid(),
        name: dayjs().format('D MMM YYYY h:mm a'),
        animalType: zodRes.data.petType,
        userId: session.user.id,
        customerName: zodRes.data.petowner,
        customerEmail: zodRes.data.petownerEmail
      }
    })

    await db.transcript.create({
      data: { language: zodRes.data.lang, consultationId: consultationDB.id, transcriptText: zodRes.data.transcript }
    })
  } catch (error) {
    console.error(error)
    return {
      errors: {
        _form: [
          'Something went wrong!',
          'We apologize. Something is wrong with the provided data. Please try resubmitting it.'
        ]
      }
    }
  }

  redirect(`/consultation/${consultationDB.id}/?template=${templateDB?.id ?? ''}`)
}

export async function getConsultation(id: string) {}
export async function removeConsultation(id: string) {
  await db.$transaction(async db => {
    await db.transcript.updateMany({ where: { consultationId: id }, data: { deleted: true } })
    await db.note.updateMany({ where: { consultationId: id }, data: { deleted: true } })
    await db.consultation.update({ where: { id }, data: { deleted: true } })
  })

  redirect('/')
}
