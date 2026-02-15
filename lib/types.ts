export type ActivityType = 'putting' | 'chipping' | 'driving';

export interface PracticeSession {
  id: string;
  activity: ActivityType;
  date: string;          // ISO date string (YYYY-MM-DD)
  durationMinutes: number;
  notes?: string;
  createdAt: string;     // ISO timestamp
}

export const ACTIVITY_COLORS: Record<ActivityType, string> = {
  putting: '#2E7D32',
  chipping: '#1565C0',
  driving: '#E65100',
};

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  putting: 'Putting',
  chipping: 'Chipping',
  driving: 'Driving Range',
};
