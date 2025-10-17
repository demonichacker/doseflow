import type { Medication, DoseLog } from "./types"

const MEDICATIONS_KEY = "doseflow_medications"
const DOSE_LOGS_KEY = "doseflow_dose_logs"

export const storage = {
  // Medications
  getMedications: (): Medication[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(MEDICATIONS_KEY)
    return data ? JSON.parse(data) : []
  },

  saveMedications: (medications: Medication[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(MEDICATIONS_KEY, JSON.stringify(medications))
  },

  addMedication: (medication: Medication) => {
    const medications = storage.getMedications()
    medications.push(medication)
    storage.saveMedications(medications)
  },

  updateMedication: (id: string, updates: Partial<Medication>) => {
    const medications = storage.getMedications()
    const index = medications.findIndex((m) => m.id === id)
    if (index !== -1) {
      medications[index] = { ...medications[index], ...updates }
      storage.saveMedications(medications)
    }
  },

  deleteMedication: (id: string) => {
    const medications = storage.getMedications().filter((m) => m.id !== id)
    storage.saveMedications(medications)
  },

  // Dose Logs
  getDoseLogs: (): DoseLog[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(DOSE_LOGS_KEY)
    return data ? JSON.parse(data) : []
  },

  saveDoseLogs: (logs: DoseLog[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(DOSE_LOGS_KEY, JSON.stringify(logs))
  },

  addDoseLog: (log: DoseLog) => {
    const logs = storage.getDoseLogs()
    logs.push(log)
    storage.saveDoseLogs(logs)
  },

  updateDoseLog: (id: string, updates: Partial<DoseLog>) => {
    const logs = storage.getDoseLogs()
    const index = logs.findIndex((l) => l.id === id)
    if (index !== -1) {
      logs[index] = { ...logs[index], ...updates }
      storage.saveDoseLogs(logs)
    }
  },
}
