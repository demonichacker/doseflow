"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { storage } from "@/lib/storage"
import { getTodayString, formatTime, getTimeString } from "@/lib/utils/date-utils"
import type { Medication, DoseLog } from "@/lib/types"
import { CheckCircle2, XCircle, Clock, CalendarIcon, StickyNote } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LogPage() {
  const { toast } = useToast()
  const [medications, setMedications] = useState<Medication[]>([])
  const [todayLogs, setTodayLogs] = useState<DoseLog[]>([])
  const [selectedDose, setSelectedDose] = useState<{
    medication: Medication
    time: string
    log?: DoseLog
  } | null>(null)
  const [notes, setNotes] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const meds = storage.getMedications()
    const logs = storage.getDoseLogs()
    const today = getTodayString()
    const todaysDoses = logs.filter((log) => log.date === today)

    setMedications(meds)
    setTodayLogs(todaysDoses)
  }

  const getTodaySchedule = () => {
    const today = getTodayString()
    const schedule: Array<{ medication: Medication; time: string; log?: DoseLog }> = []

    medications.forEach((med) => {
      med.times.forEach((time) => {
        const log = todayLogs.find((l) => l.medicationId === med.id && l.scheduledTime === time)
        schedule.push({ medication: med, time, log })
      })
    })

    return schedule.sort((a, b) => a.time.localeCompare(b.time))
  }

  const getHistoryLogs = () => {
    const allLogs = storage.getDoseLogs()
    const today = getTodayString()
    return allLogs
      .filter((log) => log.date !== today)
      .sort((a, b) => {
        const dateCompare = b.date.localeCompare(a.date)
        if (dateCompare !== 0) return dateCompare
        return b.scheduledTime.localeCompare(a.scheduledTime)
      })
      .slice(0, 20) // Show last 20 logs
  }

  const handleLogDose = (
    medication: Medication,
    time: string,
    status: "taken" | "missed" | "snoozed",
    existingLog?: DoseLog,
  ) => {
    setSelectedDose({ medication, time, log: existingLog })
    setNotes(existingLog?.notes || "")
    setIsDialogOpen(true)

    // Auto-submit for taken/missed without notes dialog
    if (!existingLog) {
      submitLog(medication, time, status, "")
      setIsDialogOpen(false)
    }
  }

  const submitLog = (
    medication: Medication,
    time: string,
    status: "taken" | "missed" | "snoozed",
    logNotes: string,
  ) => {
    const today = getTodayString()
    const now = getTimeString()

    const log: DoseLog = {
      id: Date.now().toString(),
      medicationId: medication.id,
      scheduledTime: time,
      actualTime: status === "taken" ? now : undefined,
      status,
      notes: logNotes,
      date: today,
    }

    storage.addDoseLog(log)
    loadData()

    const statusMessages = {
      taken: "Dose marked as taken",
      missed: "Dose marked as missed",
      snoozed: "Dose snoozed for 10 minutes",
    }

    toast({
      title: statusMessages[status],
      description: `${medication.name} - ${formatTime(time)}`,
    })
  }

  const handleDialogSubmit = (status: "taken" | "missed" | "snoozed") => {
    if (selectedDose) {
      submitLog(selectedDose.medication, selectedDose.time, status, notes)
      setIsDialogOpen(false)
      setNotes("")
      setSelectedDose(null)
    }
  }

  const todaySchedule = getTodaySchedule()
  const historyLogs = getHistoryLogs()

  const getMedicationById = (id: string) => {
    return medications.find((m) => m.id === id)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Log Doses</h1>
          <p className="text-muted-foreground">Track your medication intake</p>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList>
            <TabsTrigger value="today">Today's Doses</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-4">
            {todaySchedule.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <CalendarIcon className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No doses scheduled</h3>
                  <p className="text-muted-foreground text-center max-w-md">
                    Add medications to start tracking your doses
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {todaySchedule.map((item, index) => (
                  <motion.div
                    key={`${item.medication.id}-${item.time}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card
                      className={`${
                        item.log
                          ? item.log.status === "taken"
                            ? "border-green-500/50 bg-green-500/5"
                            : item.log.status === "missed"
                              ? "border-red-500/50 bg-red-500/5"
                              : "border-yellow-500/50 bg-yellow-500/5"
                          : ""
                      }`}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className="h-12 w-12 rounded-xl flex items-center justify-center text-white font-bold text-xl"
                              style={{ backgroundColor: item.medication.color }}
                            >
                              {item.medication.name.charAt(0)}
                            </div>
                            <div>
                              <CardTitle className="text-lg">{item.medication.name}</CardTitle>
                              <CardDescription>{item.medication.dosage}</CardDescription>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-lg">{formatTime(item.time)}</p>
                            {item.log && (
                              <p
                                className={`text-xs font-medium ${
                                  item.log.status === "taken"
                                    ? "text-green-500"
                                    : item.log.status === "missed"
                                      ? "text-red-500"
                                      : "text-yellow-500"
                                }`}
                              >
                                {item.log.status.charAt(0).toUpperCase() + item.log.status.slice(1)}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {item.log ? (
                          <div className="space-y-3">
                            {item.log.actualTime && (
                              <p className="text-sm text-muted-foreground">
                                Logged at {formatTime(item.log.actualTime)}
                              </p>
                            )}
                            {item.log.notes && (
                              <div className="p-3 rounded-lg bg-muted">
                                <p className="text-sm flex items-start gap-2">
                                  <StickyNote className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                  {item.log.notes}
                                </p>
                              </div>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full bg-transparent"
                              onClick={() => handleLogDose(item.medication, item.time, "taken", item.log)}
                            >
                              Update Log
                            </Button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                              onClick={() => handleLogDose(item.medication, item.time, "taken")}
                            >
                              <CheckCircle2 className="h-4 w-4 mr-2" />
                              Taken
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 bg-transparent"
                              onClick={() => handleLogDose(item.medication, item.time, "snoozed")}
                            >
                              <Clock className="h-4 w-4 mr-2" />
                              Snooze
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-destructive hover:text-destructive bg-transparent"
                              onClick={() => handleLogDose(item.medication, item.time, "missed")}
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {historyLogs.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <Clock className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No history yet</h3>
                  <p className="text-muted-foreground text-center max-w-md">
                    Your dose history will appear here as you log medications
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {historyLogs.map((log, index) => {
                  const medication = getMedicationById(log.medicationId)
                  if (!medication) return null

                  return (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-semibold"
                                style={{ backgroundColor: medication.color }}
                              >
                                {medication.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-semibold">{medication.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {log.date} at {formatTime(log.scheduledTime)}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span
                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                                  log.status === "taken"
                                    ? "bg-green-500/10 text-green-500"
                                    : log.status === "missed"
                                      ? "bg-red-500/10 text-red-500"
                                      : "bg-yellow-500/10 text-yellow-500"
                                }`}
                              >
                                {log.status === "taken" && <CheckCircle2 className="h-3 w-3" />}
                                {log.status === "missed" && <XCircle className="h-3 w-3" />}
                                {log.status === "snoozed" && <Clock className="h-3 w-3" />}
                                {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                              </span>
                            </div>
                          </div>
                          {log.notes && (
                            <div className="mt-3 p-2 rounded bg-muted">
                              <p className="text-sm">{log.notes}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Notes Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Notes</DialogTitle>
            <DialogDescription>
              {selectedDose && (
                <>
                  {selectedDose.medication.name} - {formatTime(selectedDose.time)}
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="e.g., Felt dizzy, Took with breakfast"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              className="bg-green-500 hover:bg-green-600 text-white flex-1"
              onClick={() => handleDialogSubmit("taken")}
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Mark as Taken
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent" onClick={() => handleDialogSubmit("missed")}>
              <XCircle className="h-4 w-4 mr-2" />
              Mark as Missed
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
