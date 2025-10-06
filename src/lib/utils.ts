import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getVideoThumbnail(videoUrl?: string): string {
  if (!videoUrl) {
    return 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop'
  }
  
  // For demo purposes, return a placeholder image
  // In production, this would extract thumbnail from video URL
  return videoUrl
}
