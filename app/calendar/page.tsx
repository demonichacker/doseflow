"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { storage } from "@/lib/storage"
import type { DoseLog, Medication } from "@/lib/types"
import { ChevronLeft, ChevronRight, CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [logs, setLogs] = useState<DoseLog[]>([])
  const [medications, setMedications] = useState<Medication[]>([])
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  useEffect(() => {
    setLogs(storage.getDoseLogs())
    setMedications(storage.getMedications())
  }, [])

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const getAdherenceForDate = (dateString: string) => {
    const dayLogs = logs.filter((log) => log.date === dateString)
    if (dayLogs.length === 0) return null

    const taken = dayLogs.filter((log) => log.status === "taken").length
    const total = dayLogs.length
    return Math.round((taken / total) * 100)
  }

  const getColorForAdherence = (adherence: number | null) => {
    if (adherence === null) return "bg-muted"
    if (adherence === 100) return "bg-green-500"
    if (adherence >= 75) return "bg-green-400"
    if (adherence >= 50) return "bg-yellow-400"
    if (adherence >= 25) return "bg-orange-400"
    return "bg-red-400"
  }

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate)

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const getDateString = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  const getLogsForDate = (dateString: string) => {
    return logs.filter((log) => log.date === dateString)
  }

  const getMedicationById = (id: string) => {
    return medications.find((m) => m.id === id)
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const selectedDateLogs = selectedDate ? getLogsForDate(selectedDate) : []

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Calendar</h1>
          <p className="text-muted-foreground">View your medication adherence over time</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {monthNames[month]} {year}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={previousMonth}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={nextMonth}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardDescription>Click on a day to see details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {dayNames.map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                      {day}
                    </div>
                  ))}

                  {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                    <div key={`empty-${index}`} />
                  ))}

                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1
                    const dateString = getDateString(day)
                    const adherence = getAdherenceForDate(dateString)
                    const isSelected = selectedDate === dateString
                    const isToday = new Date().toISOString().split("T")[0] === dateString

                    return (
                      <motion.button
                        key={day}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.01 }}
                        onClick={() => setSelectedDate(dateString)}
                        className={`aspect-square rounded-lg flex flex-col items-center justify-center p-2 transition-all hover:scale-105 ${
                          isSelected ? "ring-2 ring-primary ring-offset-2" : ""
                        } ${getColorForAdherence(adherence)} ${
                          adherence !== null ? "text-white" : "text-foreground"
                        } ${isToday ? "ring-2 ring-primary" : ""}`}
                      >
                        <span className="text-sm font-semibold">{day}</span>
                        {adherence !== null && <span className="text-xs">{adherence}%</span>}
                      </motion.button>
                    )
                  })}
                </div>

                <div className="mt-6 flex items-center justify-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-green-500" />
                    <span className="text-muted-foreground">100%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-green-400" />
                    <span className="text-muted-foreground">75-99%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-yellow-400" />
                    <span className="text-muted-foreground">50-74%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-orange-400" />
                    <span className="text-muted-foreground">25-49%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-red-400" />
                    <span className="text-muted-foreground">0-24%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>
                  {selectedDate
                    ? new Date(selectedDate).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Select a Date"}
                </CardTitle>
                <CardDescription>
                  {selectedDateLogs.length > 0
                    ? `${selectedDateLogs.length} dose${selectedDateLogs.length > 1 ? "s" : ""} logged`
                    : "No doses logged"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedDate ? (
                  selectedDateLogs.length > 0 ? (
                    <div className="space-y-3">
                      {selectedDateLogs.map((log) => {
                        const medication = getMedicationById(log.medicationId)
                        if (!medication) return null

                        return (
                          <div key={log.id} className="p-3 rounded-lg border border-border">
                            <div className="flex items-center gap-2 mb-2">
                              <div
                                className="h-8 w-8 rounded-lg flex items-center justify-center text-white text-sm font-semibold"
                                style={{ backgroundColor: medication.color }}
                              >
                                {medication.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="font-semibold text-sm">{medication.name}</p>
                                <p className="text-xs text-muted-foreground">{medication.dosage}</p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">{log.scheduledTime}</span>
                              <span
                                className={`px-2 py-1 rounded-full font-medium ${
                                  log.status === "taken"
                                    ? "bg-green-500/10 text-green-500"
                                    : log.status === "missed"
                                      ? "bg-red-500/10 text-red-500"
                                      : "bg-yellow-500/10 text-yellow-500"
                                }`}
                              >
                                {log.status}
                              </span>
                            </div>
                            {log.notes && <p className="mt-2 text-xs text-muted-foreground italic">{log.notes}</p>}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <CalendarIcon className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No doses logged for this day</p>
                    </div>
                  )
                ) : (
                  <div className="text-center py-8">
                    <CalendarIcon className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Select a date to view details</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
