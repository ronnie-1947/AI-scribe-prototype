import { db } from '@/db'

// Demo quota: a user may record this many consultations (each yields one AI note).
export const RECORDING_LIMIT = Number(process.env.NOTE_GENERATION_LIMIT) || 10

export interface RecordingUsage {
  used: number
  limit: number
  remaining: number
  reached: boolean
}

// Counts non-deleted consultations (recordings) for a user. Deleting a consultation
// refunds a recording, matching the note-generation guard in /api/notes.
export async function getRecordingUsage(userId: string): Promise<RecordingUsage> {
  const used = await db.consultation.count({ where: { deleted: false, userId } })
  const limit = RECORDING_LIMIT

  return { used, limit, remaining: Math.max(limit - used, 0), reached: used >= limit }
}
