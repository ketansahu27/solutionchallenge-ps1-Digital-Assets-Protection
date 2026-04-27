import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string) {
  if (!dateString) return 'Unknown Date'
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    }).format(new Date(dateString))
  } catch {
    return 'Invalid Date'
  }
}

export function calculateSeverity(views: number): 'critical' | 'high' | 'medium' | 'low' {
  if (views > 1000000) return 'critical'
  if (views > 100000) return 'high'
  if (views > 10000) return 'medium'
  return 'low'
}
