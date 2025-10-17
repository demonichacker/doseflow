export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: "daily" | "twice-daily" | "three-times-daily" | "custom"
  times: string[] // e.g., ["08:00", "20:00"]
  startDate: string
  endDate?: string
  notes?: string
  color: string
}

export interface DoseLog {
  id: string
  medicationId: string
  scheduledTime: string
  actualTime?: string
  status: "taken" | "missed" | "snoozed" | "pending"
  notes?: string
  date: string
}

export interface AdherenceStats {
  totalDoses: number
  takenDoses: number
  missedDoses: number
  snoozedDoses: number
  adherenceRate: number
  currentStreak: number
}
