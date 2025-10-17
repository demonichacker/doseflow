"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { storage } from "@/lib/storage"
import { formatTime, getNextDoseTime } from "@/lib/utils/date-utils"
import type { Medication } from "@/lib/types"
import { Plus, Clock, Edit, Trash2, PillIcon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function MedicationsPage() {
  const [medications, setMedications] = useState<Medication[]>([])

  useEffect(() => {
    loadMedications()
  }, [])

  const loadMedications = () => {
    const meds = storage.getMedications()
    setMedications(meds)
  }

  const handleDelete = (id: string) => {
    storage.deleteMedication(id)
    loadMedications()
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">My Medications</h1>
            <p className="text-muted-foreground text-sm sm:text-base">Manage your medication schedule</p>
          </div>
          <Link href="/meds/new" className="w-full sm:w-auto">
            <Button className="gradient-primary text-white w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Add Medication</span>
              <span className="sm:hidden">Add Med</span>
            </Button>
          </Link>
        </div>

        {medications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <PillIcon className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No medications yet</h3>
              <p className="text-muted-foreground mb-6 text-center max-w-md">
                Start tracking your medications by adding your first prescription
              </p>
              <Link href="/meds/new">
                <Button className="gradient-primary text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Medication
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {medications.map((med, index) => {
              const nextDose = getNextDoseTime(med.times)
              return (
                <motion.div
                  key={med.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                       <div className="flex items-center gap-3">
                         <div
                           className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl flex items-center justify-center text-white font-bold text-lg sm:text-xl"
                           style={{ backgroundColor: med.color }}
                         >
                           {med.name.charAt(0)}
                         </div>
                         <div className="min-w-0 flex-1">
                           <CardTitle className="text-base sm:text-lg truncate">{med.name}</CardTitle>
                           <CardDescription className="text-sm">{med.dosage}</CardDescription>
                         </div>
                       </div>
                     </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Schedule</p>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {med.times.map((time) => (
                              <span
                                key={time}
                                className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full bg-muted text-xs sm:text-sm"
                              >
                                <Clock className="h-3 w-3" />
                                <span className="hidden sm:inline">{formatTime(time)}</span>
                                <span className="sm:hidden">{time}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        {nextDose && (
                          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                            <p className="text-xs text-muted-foreground mb-1">Next Dose</p>
                            <p className="font-semibold text-primary">{formatTime(nextDose)}</p>
                          </div>
                        )}

                        {med.notes && (
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Notes</p>
                            <p className="text-sm">{med.notes}</p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent text-xs sm:text-sm">
                            <Edit className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Edit</span>
                            <span className="sm:hidden">Edit</span>
                          </Button>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-destructive hover:text-destructive bg-transparent px-2 sm:px-3"
                              >
                                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Medication?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently delete {med.name} and all associated dose logs. This action
                                  cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(med.id)} className="bg-destructive">
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
