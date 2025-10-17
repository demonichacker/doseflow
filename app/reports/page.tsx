"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { storage } from "@/lib/storage"
import type { DoseLog, Medication } from "@/lib/types"
import { FileText, Download, Share2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ReportsPage() {
  const { toast } = useToast()
  const [logs, setLogs] = useState<DoseLog[]>([])
  const [medications, setMedications] = useState<Medication[]>([])
  const [timeRange, setTimeRange] = useState<"7" | "30" | "90">("30")
  const [isGenerating, setIsGenerating] = useState(false)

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

  const calculateReportData = () => {
    const days = Number.parseInt(timeRange)
    const dateRange = getDateRange(days)
    const relevantLogs = logs.filter((log) => dateRange.includes(log.date))

    const taken = relevantLogs.filter((log) => log.status === "taken").length
    const missed = relevantLogs.filter((log) => log.status === "missed").length
    const snoozed = relevantLogs.filter((log) => log.status === "snoozed").length
    const total = relevantLogs.length

    const adherenceRate = total > 0 ? Math.round((taken / total) * 100) : 0

    const medicationStats = medications.map((med) => {
      const medLogs = relevantLogs.filter((log) => log.medicationId === med.id)
      const medTaken = medLogs.filter((log) => log.status === "taken").length
      const medTotal = medLogs.length

      return {
        name: med.name,
        dosage: med.dosage,
        adherence: medTotal > 0 ? Math.round((medTaken / medTotal) * 100) : 0,
        taken: medTaken,
        missed: medLogs.filter((log) => log.status === "missed").length,
        total: medTotal,
      }
    })

    return {
      dateRange: {
        start: dateRange[0],
        end: dateRange[dateRange.length - 1],
      },
      overall: {
        adherenceRate,
        taken,
        missed,
        snoozed,
        total,
      },
      medications: medicationStats,
    }
  }

  const generatePDF = () => {
    setIsGenerating(true)
    const reportData = calculateReportData()

    // Simulate PDF generation
    setTimeout(() => {
      setIsGenerating(false)
      toast({
        title: "PDF Generated",
        description: "Your adherence report has been created successfully.",
      })
    }, 1500)
  }

  const generateCSV = () => {
    const reportData = calculateReportData()
    const days = Number.parseInt(timeRange)
    const dateRange = getDateRange(days)
    const relevantLogs = logs.filter((log) => dateRange.includes(log.date))

    // Create CSV content
    let csv = "Date,Medication,Dosage,Scheduled Time,Status,Notes\n"

    relevantLogs.forEach((log) => {
      const medication = medications.find((m) => m.id === log.medicationId)
      if (medication) {
        csv += `${log.date},${medication.name},${medication.dosage},${log.scheduledTime},${log.status},"${log.notes || ""}"\n`
      }
    })

    // Create download link
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `doseflow-report-${reportData.dateRange.start}-to-${reportData.dateRange.end}.csv`
    a.click()
    window.URL.revokeObjectURL(url)

    toast({
      title: "CSV Downloaded",
      description: "Your adherence report has been downloaded.",
    })
  }

  const shareReport = () => {
    const reportData = calculateReportData()

    // Simulate creating shareable link
    const shareId = Math.random().toString(36).substring(7)
    const shareUrl = `${window.location.origin}/share/${shareId}`

    navigator.clipboard.writeText(shareUrl)

    toast({
      title: "Link Copied",
      description: "Shareable report link copied to clipboard.",
    })
  }

  const reportData = calculateReportData()

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Reports</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Generate and share your adherence reports</p>
        </div>

        <div className="space-y-8">
          {/* Report Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Report Settings</CardTitle>
              <CardDescription>Configure your adherence report</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Time Period</Label>
                <Select value={timeRange} onValueChange={(v) => setTimeRange(v as "7" | "30" | "90")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 Days</SelectItem>
                    <SelectItem value="30">Last 30 Days</SelectItem>
                    <SelectItem value="90">Last 90 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1 gradient-primary text-white" onClick={generatePDF} disabled={isGenerating}>
                  <FileText className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">{isGenerating ? "Generating..." : "Generate PDF"}</span>
                  <span className="sm:hidden">{isGenerating ? "Generating..." : "PDF"}</span>
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={generateCSV}>
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Download CSV</span>
                  <span className="sm:hidden">CSV</span>
                </Button>
                <Button variant="outline" size="sm" onClick={shareReport} className="sm:px-3">
                  <Share2 className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Share</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Report Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Report Preview</CardTitle>
              <CardDescription>
                {new Date(reportData.dateRange.start).toLocaleDateString()} -{" "}
                {new Date(reportData.dateRange.end).toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overall Stats */}
              <div>
                <h3 className="font-semibold mb-4">Overall Adherence</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Adherence Rate</p>
                    <p className="text-2xl font-bold gradient-text">{reportData.overall.adherenceRate}%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Doses Taken</p>
                    <p className="text-2xl font-bold">{reportData.overall.taken}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Doses Missed</p>
                    <p className="text-2xl font-bold">{reportData.overall.missed}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Total Doses</p>
                    <p className="text-2xl font-bold">{reportData.overall.total}</p>
                  </div>
                </div>
              </div>

              {/* Per-Medication Stats */}
              <div>
                <h3 className="font-semibold mb-4">Medication Breakdown</h3>
                <div className="space-y-3">
                  {reportData.medications.map((med, index) => (
                    <motion.div
                      key={med.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 rounded-lg border border-border"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold truncate">{med.name}</p>
                          <p className="text-sm text-muted-foreground">{med.dosage}</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-xl sm:text-2xl font-bold gradient-text">{med.adherence}%</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                        <span>
                          Taken: <span className="font-medium text-foreground">{med.taken}</span>
                        </span>
                        <span>
                          Missed: <span className="font-medium text-foreground">{med.missed}</span>
                        </span>
                        <span>
                          Total: <span className="font-medium text-foreground">{med.total}</span>
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">
                  This report was generated on {new Date().toLocaleDateString()} and includes data from the last{" "}
                  {timeRange} days. Share this report with your healthcare provider to discuss your medication
                  adherence.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
