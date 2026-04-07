import { auth } from '@/auth'
import { db } from '@/db'
import React from 'react'
import SidebarItems from './sidebar-items'

// Fetch consultation from database

// Store it in state

// Fetch new consultations on infinite scroll

async function ConsultationList() {
  const session = await auth()

  const consultations = await db.consultation.findMany({
    where: { userId: session?.user?.id, deleted: false },
    select: { name: true, id: true },
    orderBy: { updatedAt: 'desc' }
  })

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {consultations?.length ? (
        <SidebarItems serverFetchedConsultations={consultations} />
      ) : (
        <div className="p-8 text-center">
          <p className="text-sm text-muted-foreground text-nowrap">No consultation history</p>
        </div>
      )}
    </div>
  )
}

export default ConsultationList
