"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { storage } from "@/lib/storage"
import { getTodayString, formatTime } from "@/lib/utils/date-utils"
import type { Medication, DoseLog, AdherenceStats } from "@/lib/types"
import { Plus, Clock, CheckCircle2, XCircle, TrendingUp, Flame } from "lucide-react"

export default function DashboardPage() {
  const [medications, setMedications] = useState<Medication[]>([])
  const [todayLogs, setTodayLogs] = useState<DoseLog[]>([])
  const [stats, setStats] = useState<AdherenceStats>({
    totalDoses: 0,
    takenDoses: 0,
    missedDoses: 0,
    snoozedDoses: 0,
    adherenceRate: 0,
    currentStreak: 7,
  })

  useEffect(() => {
    const meds = storage.getMedications()
    const logs = storage.getDoseLogs()
    const today = getTodayString()
    const todaysDoses = logs.filter((log) => log.date === today)

    setMedications(meds)
    setTodayLogs(todaysDoses)

    // Calculate stats
    const taken = todaysDoses.filter((l) => l.status === "taken").length
    const missed = todaysDoses.filter((l) => l.status === "missed").length
    const snoozed = todaysDoses.filter((l) => l.status === "snoozed").length
    const total = todaysDoses.length

    setStats({
      totalDoses: total,
      takenDoses: taken,
      missedDoses: missed,
      snoozedDoses: snoozed,
      adherenceRate: total > 0 ? Math.round((taken / total) * 100) : 0,
      currentStreak: 7,
    })
  }, [])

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

  const todaySchedule = getTodaySchedule()

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome Back!</h1>
          <p className="text-muted-foreground">Here's your medication overview for today</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Adherence Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold gradient-text">{stats.adherenceRate}%</div>
                <Progress value={stats.adherenceRate} className="mt-2" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Doses Taken</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {stats.takenDoses}/{stats.totalDoses}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Today</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Missed Doses</CardTitle>
                <XCircle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.missedDoses}</div>
                <p className="text-xs text-muted-foreground mt-1">Today</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                <Flame className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.currentStreak}</div>
                <p className="text-xs text-muted-foreground mt-1">Days on track</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Schedule</CardTitle>
                    <CardDescription>Your medication schedule for today</CardDescription>
                  </div>
                  <Link href="/meds/new">
                    <Button size="sm" className="gradient-primary text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Medication
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {todaySchedule.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">No medications scheduled for today</p>
                    <Link href="/meds/new">
                      <Button variant="outline">Add Your First Medication</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {todaySchedule.map((item, index) => (
                      <motion.div
                        key={`${item.medication.id}-${item.time}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className="h-12 w-12 rounded-xl flex items-center justify-center text-white font-semibold"
                            style={{ backgroundColor: item.medication.color }}
                          >
                            {item.medication.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-semibold">{item.medication.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.medication.dosage}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-medium">{formatTime(item.time)}</p>
                            {item.log && (
                              <p
                                className={`text-xs ${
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

                          {!item.log && (
                            <Link href="/log">
                              <Button size="sm" variant="outline">
                                Log Dose
                              </Button>
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/log">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Log a Dose
                  </Button>
                </Link>
                <Link href="/meds/new">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Medication
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="gradient-primary text-white">
              <CardHeader>
                <CardTitle>Keep It Up!</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm opacity-90 mb-4">
                  You're on a {stats.currentStreak}-day streak! Consistency is key to better health outcomes.
                </p>
                <Button variant="secondary" size="sm" className="w-full">
                  View Progress
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
