import Navbar from '@/components/navbar'
import React from 'react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import SettingsTabs from './tabs'
import { db } from '@/db'

const Settings = async () => {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  const user = await db.user.findFirst({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      password: true,
      templates: {
        where: { AND: { type: 'user', userId: session.user.id } },
        select: { id: true, name: true, templateText: true }
      }
    }
  })

  if (!user) redirect('/login')

  const notesUsed = await db.note.count({
    where: { deleted: false, consultation: { userId: user.id } }
  })
  const noteLimit = Number(process.env.NOTE_GENERATION_LIMIT) || 10

  return (
    <>
      <Navbar noSidebar={true} />
      <main className="sm:p-14 px-8 py-14 max-w-screen-xl mx-auto">
        <SettingsTabs user={{ ...user, password: !!user.password }} notesUsed={notesUsed} noteLimit={noteLimit} />
      </main>
    </>
  )
}

export default Settings
