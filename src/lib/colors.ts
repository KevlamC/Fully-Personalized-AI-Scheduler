export const energyColors = {
  DEEP: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    badge: 'bg-blue-100',
    hex: '#3b82f6'
  },
  MEDIUM: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    badge: 'bg-violet-100',
    hex: '#8b5cf6'
  },
  LOW: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100',
    hex: '#10b981'
  },
  RESTORATIVE: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    badge: 'bg-orange-100',
    hex: '#f97316'
  },
  ENERGIZING: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    badge: 'bg-amber-100',
    hex: '#f59e0b'
  }
} as const;

export const capacityColors = {
  HEALTHY: { bg: 'bg-emerald-500', text: 'text-emerald-700', hex: '#10b981' },
  TIGHT: { bg: 'bg-amber-500', text: 'text-amber-700', hex: '#f59e0b' },
  UNSUSTAINABLE: { bg: 'bg-red-500', text: 'text-red-700', hex: '#ef4444' }
} as const;

export const priorityColors = [
  { stars: 1, color: 'text-gray-400' },
  { stars: 2, color: 'text-blue-400' },
  { stars: 3, color: 'text-violet-400' },
  { stars: 4, color: 'text-orange-400' },
  { stars: 5, color: 'text-red-400' }
] as const;
