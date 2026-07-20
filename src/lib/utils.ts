import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(value?: string) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-ET', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value));
}

export function toPlainText(value?: string) {
  return value?.replace(/[#*_>`]/g, '').trim() ?? '';
}
