"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { storage } from "@/lib/storage"
import type { DoseLog, Medication } from "@/lib/types"
import { TrendingUp, TrendingDown, Award, Target } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

export default function AnalyticsPage() {
  const [logs, setLogs] = useState<DoseLog[]>([])
  const [medications, setMedications] = useState<Medication[]>([])
  const [timeRange, setTimeRange] = useState<"7" | "30" | "90">("30")

  useEffect(() => {
    setLogs(storage.getDoseLogs())
    setMedications(storage.getMedications())
  }, [])

  const getDateRange = (days: number) => {
    const dates: string[] = []
    const today = new Date()

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      dates.push(date.toISOString().split("T")[0])
    }

    return dates
  }

  const calculateAdherenceData = () => {
    const days = Number.parseInt(timeRange)
    const dateRange = getDateRange(days)

    return dateRange.map((date) => {
      const dayLogs = logs.filter((log) => log.date === date)
      const taken = dayLogs.filter((log) => log.status === "taken").length
      const total = dayLogs.length

      return {
        date: new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        adherence: total > 0 ? Math.round((taken / total) * 100) : 0,
        taken,
        missed: dayLogs.filter((log) => log.status === "missed").length,
        total,
      }
    })
  }

  const calculateMedicationStats = () => {
    return medications.map((med) => {
      const medLogs = logs.filter((log) => log.medicationId === med.id)
      const taken = medLogs.filter((log) => log.status === "taken").length
      const total = medLogs.length

      return {
        name: med.name,
        adherence: total > 0 ? Math.round((taken / total) * 100) : 0,
        taken,
        missed: medLogs.filter((log) => log.status === "missed").length,
        total,
      }
    })
  }

  const calculateOverallStats = () => {
    const days = Number.parseInt(timeRange)
    const dateRange = getDateRange(days)
    const relevantLogs = logs.filter((log) => dateRange.includes(log.date))

    const taken = relevantLogs.filter((log) => log.status === "taken").length
    const missed = relevantLogs.filter((log) => log.status === "missed").length
    const total = relevantLogs.length

    const adherenceRate = total > 0 ? Math.round((taken / total) * 100) : 0

    // Calculate streak
    let currentStreak = 0
    for (let i = 0; i < dateRange.length; i++) {
      const date = dateRange[dateRange.length - 1 - i]
      const dayLogs = logs.filter((log) => log.date === date)
      const dayTaken = dayLogs.filter((log) => log.status === "taken").length
      const dayTotal = dayLogs.length

      if (dayTotal > 0 && dayTaken === dayTotal) {
        currentStreak++
      } else if (dayTotal > 0) {
        break
      }
    }

    return {
      adherenceRate,
      taken,
      missed,
      total,
      currentStreak,
      improvement: adherenceRate >= 75 ? "positive" : adherenceRate >= 50 ? "neutral" : "negative",
    }
  }

  const adherenceData = calculateAdherenceData()
  const medicationStats = calculateMedicationStats()
  const overallStats = calculateOverallStats()

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Analytics</h1>
          <p className="text-muted-foreground">Track your medication adherence trends</p>
        </div>

        <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as "7" | "30" | "90")} className="mb-8">
          <TabsList>
            <TabsTrigger value="7">7 Days</TabsTrigger>
            <TabsTrigger value="30">30 Days</TabsTrigger>
            <TabsTrigger value="90">90 Days</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Overall Adherence</CardTitle>
                {overallStats.improvement === "positive" ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold gradient-text">{overallStats.adherenceRate}%</div>
                <p className="text-xs text-muted-foreground mt-1">Last {timeRange} days</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Doses Taken</CardTitle>
                <Target className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {overallStats.taken}/{overallStats.total}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Total doses</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Doses Missed</CardTitle>
                <TrendingDown className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{overallStats.missed}</div>
                <p className="text-xs text-muted-foreground mt-1">Last {timeRange} days</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                <Award className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{overallStats.currentStreak}</div>
                <p className="text-xs text-muted-foreground mt-1">Perfect days</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Adherence Trend</CardTitle>
              <CardDescription>Daily adherence percentage over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={adherenceData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis domain={[0, 100]} className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="adherence"
                    stroke="#0EA5A4"
                    strokeWidth={2}
                    dot={{ fill: "#0EA5A4", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Taken vs Missed</CardTitle>
              <CardDescription>Daily dose completion</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={adherenceData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="taken" fill="#10B981" name="Taken" />
                  <Bar dataKey="missed" fill="#EF4444" name="Missed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Per-Medication Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Adherence by Medication</CardTitle>
            <CardDescription>Compare adherence rates across your medications</CardDescription>
          </CardHeader>
          <CardContent>
            {medicationStats.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={medicationStats} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" domain={[0, 100]} className="text-xs" />
                    <YAxis dataKey="name" type="category" width={100} className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="adherence" fill="#06B6D4" name="Adherence %" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6 space-y-3">
                  {medicationStats.map((stat, index) => (
                    <motion.div
                      key={stat.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-semibold">{stat.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {stat.taken} taken, {stat.missed} missed
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold gradient-text">{stat.adherence}%</p>
                        <p className="text-xs text-muted-foreground">adherence</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No medication data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
