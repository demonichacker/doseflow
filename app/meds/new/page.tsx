"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { storage } from "@/lib/storage"
import { getTodayString } from "@/lib/utils/date-utils"
import type { Medication } from "@/lib/types"
import { ArrowLeft, Plus, X } from "lucide-react"
import Link from "next/link"

const MEDICATION_COLORS = ["#0EA5A4", "#06B6D4", "#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981", "#EF4444"]

export default function NewMedicationPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [dosage, setDosage] = useState("")
  const [frequency, setFrequency] = useState<"daily" | "twice-daily" | "three-times-daily" | "custom">("daily")
  const [times, setTimes] = useState<string[]>(["08:00"])
  const [notes, setNotes] = useState("")
  const [selectedColor, setSelectedColor] = useState(MEDICATION_COLORS[0])
  const [isLoading, setIsLoading] = useState(false)

  const handleFrequencyChange = (value: string) => {
    const freq = value as "daily" | "twice-daily" | "three-times-daily" | "custom"
    setFrequency(freq)

    // Set default times based on frequency
    switch (freq) {
      case "daily":
        setTimes(["08:00"])
        break
      case "twice-daily":
        setTimes(["08:00", "20:00"])
        break
      case "three-times-daily":
        setTimes(["08:00", "14:00", "20:00"])
        break
      case "custom":
        setTimes(["08:00"])
        break
    }
  }

  const addTime = () => {
    setTimes([...times, "08:00"])
  }

  const removeTime = (index: number) => {
    setTimes(times.filter((_, i) => i !== index))
  }

  const updateTime = (index: number, value: string) => {
    const newTimes = [...times]
    newTimes[index] = value
    setTimes(newTimes)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const medication: Medication = {
      id: Date.now().toString(),
      name,
      dosage,
      frequency,
      times: times.sort(),
      startDate: getTodayString(),
      notes,
      color: selectedColor,
    }

    storage.addMedication(medication)

    setTimeout(() => {
      setIsLoading(false)
      router.push("/meds")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <Link
            href="/meds"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Medications
          </Link>
          <h1 className="text-4xl font-bold mb-2">Add New Medication</h1>
          <p className="text-muted-foreground">Enter your medication details and schedule</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card>
            <CardHeader>
              <CardTitle>Medication Information</CardTitle>
              <CardDescription>Fill in the details about your medication</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Medication Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Metformin"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dosage">Dosage *</Label>
                  <Input
                    id="dosage"
                    placeholder="e.g., 500mg"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency *</Label>
                  <Select value={frequency} onValueChange={handleFrequencyChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Once Daily</SelectItem>
                      <SelectItem value="twice-daily">Twice Daily</SelectItem>
                      <SelectItem value="three-times-daily">Three Times Daily</SelectItem>
                      <SelectItem value="custom">Custom Schedule</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Reminder Times *</Label>
                    {frequency === "custom" && (
                      <Button type="button" variant="outline" size="sm" onClick={addTime}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Time
                      </Button>
                    )}
                  </div>
                  <div className="space-y-2">
                    {times.map((time, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={time}
                          onChange={(e) => updateTime(index, e.target.value)}
                          className="flex-1"
                          required
                        />
                        {frequency === "custom" && times.length > 1 && (
                          <Button type="button" variant="ghost" size="icon" onClick={() => removeTime(index)}>
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Color</Label>
                  <div className="flex gap-2">
                    {MEDICATION_COLORS.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`h-10 w-10 rounded-lg transition-all ${
                          selectedColor === color ? "ring-2 ring-offset-2 ring-primary scale-110" : ""
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="e.g., Take with food, avoid dairy"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1 gradient-primary text-white" disabled={isLoading}>
                    {isLoading ? "Adding..." : "Add Medication"}
                  </Button>
                  <Link href="/meds" className="flex-1">
                    <Button type="button" variant="outline" className="w-full bg-transparent">
                      Cancel
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
