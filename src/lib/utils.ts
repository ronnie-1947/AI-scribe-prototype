import { type ClassValue, clsx } from 'clsx'
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { twMerge } from 'tailwind-merge'

dayjs.extend(duration)

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatTime = (seconds: number): string => {
  const timeDuration = dayjs.duration(seconds, 'seconds')
  const hours = Math.floor(timeDuration.asHours()) // Use asHours and floor to get the total hours
  const minutes = timeDuration.minutes()
  const remainingSeconds = timeDuration.seconds()

  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
  const formattedSeconds = remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds

  if (hours > 0) {
    return `${hours}:${formattedMinutes}:${formattedSeconds}`
  } else {
    return `${minutes}:${formattedSeconds}`
  }
}

export const localStorage = () => {

  function getStoredValue(key: string): string | null {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  }

  // Function to set the value in local storage
  const setValue = (key: string, value: string) => {
    if (key === 'undefined') return
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  // Remove local value
  const removeVal = (key: string) => {
    window.localStorage.removeItem(key)
  }

  return [getStoredValue, setValue, removeVal]
}
