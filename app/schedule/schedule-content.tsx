"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  Calendar,
  Clock,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  FileText,
  ChevronRight,
  CalendarPlus,
  Info,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Navbar } from "@/components/ui/navbar"

/* ---------------- TYPES ---------------- */

type Slot = {
  id: number
  date: string
  time: string
  venue: string
}

/* ---------------- MOCK DATA ---------------- */

const scheduledExams = [
  {
    id: "math",
    subject: "Mathematics",
    code: "MATH301",
    status: "scheduled",
    upcomingExam: {
      name: "Mid-Term Examination",
      date: "2025-02-15",
      time: "09:00 AM - 12:00 PM",
      venue: "Examination Hall A, Block 1",
      seatNumber: "A-045",
    },
    previousResult: {
      score: 78,
      grade: "B+",
      passed: true,
    },
  },
  {
    id: "physics",
    subject: "Physics",
    code: "PHY302",
    status: "scheduled",
    upcomingExam: {
      name: "Mid-Term Examination",
      date: "2025-02-17",
      time: "09:00 AM - 12:00 PM",
      venue: "Examination Hall B, Block 2",
      seatNumber: "B-023",
    },
    previousResult: {
      score: 85,
      grade: "A",
      passed: true,
    },
  },
  {
    id: "chemistry",
    subject: "Chemistry",
    code: "CHEM303",
    status: "repeat",
    upcomingExam: null,
    previousResult: {
      score: 32,
      grade: "F",
      passed: false,
    },
    availableSlots: [
      { id: 1, date: "2025-02-20", time: "09:00 AM - 12:00 PM", venue: "Hall C" },
      { id: 2, date: "2025-02-22", time: "02:00 PM - 05:00 PM", venue: "Hall D" },
      { id: 3, date: "2025-02-25", time: "09:00 AM - 12:00 PM", venue: "Hall A" },
    ] as Slot[],
  },
  {
    id: "english",
    subject: "English Literature",
    code: "ENG304",
    status: "scheduled",
    upcomingExam: {
      name: "Mid-Term Examination",
      date: "2025-02-19",
      time: "02:00 PM - 05:00 PM",
      venue: "Examination Hall C, Block 1",
      seatNumber: "C-067",
    },
    previousResult: {
      score: 72,
      grade: "B",
      passed: true,
    },
  },
  {
    id: "cs",
    subject: "Computer Science",
    code: "CS305",
    status: "repeat",
    upcomingExam: null,
    previousResult: {
      score: 38,
      grade: "F",
      passed: false,
    },
    availableSlots: [
      { id: 1, date: "2025-02-21", time: "09:00 AM - 12:00 PM", venue: "Computer Lab 1" },
      { id: 2, date: "2025-02-24", time: "02:00 PM - 05:00 PM", venue: "Computer Lab 2" },
    ] as Slot[],
  },
  {
    id: "history",
    subject: "History",
    code: "HIST306",
    status: "completed",
    upcomingExam: null,
    previousResult: {
      score: 88,
      grade: "A",
      passed: true,
    },
    completedDate: "2025-01-15",
  },
]

/* ---------------- HELPERS ---------------- */

const getDayOfWeek = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" })

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

const getDaysUntil = (dateStr: string) => {
  const today = new Date()
  const examDate = new Date(dateStr)
  return Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

/* ---------------- COMPONENT ---------------- */

function ScheduleContent() {
  const searchParams = useSearchParams()
  const filterParam = searchParams.get("filter")

  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false)
  const [selectedExam, setSelectedExam] = useState<(typeof scheduledExams)[0] | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null)

  // ✅ FIXED STATE
  const [scheduledRepeats, setScheduledRepeats] = useState<Record<string, Slot>>({})

  const [activeFilter, setActiveFilter] =
    useState<"all" | "scheduled" | "repeat" | "completed">("all")

  useEffect(() => {
    if (filterParam === "repeat" || filterParam === "scheduled" || filterParam === "completed") {
      setActiveFilter(filterParam)
    }
  }, [filterParam])

  const handleOpenSchedule = (exam: (typeof scheduledExams)[0]) => {
    setSelectedExam(exam)
    setSelectedSlot(null)
    setScheduleDialogOpen(true)
  }

  const handleConfirmSchedule = () => {
    if (selectedExam && selectedSlot !== null) {
      const slot = selectedExam.availableSlots?.find((s) => s.id === selectedSlot)
      if (slot) {
        setScheduledRepeats((prev) => ({
          ...prev,
          [selectedExam.id]: slot,
        }))
      }
    }
    setScheduleDialogOpen(false)
  }

  const filteredExams = scheduledExams.filter((exam) => {
    if (activeFilter === "all") return true
    return exam.status === activeFilter
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Link href="/" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <h1 className="mb-6 text-3xl font-bold">Exam Schedule</h1>

        <div className="space-y-4">
          {filteredExams.map((exam) => {
            const isRepeatScheduled = scheduledRepeats[exam.id]

            return (
              <Card key={exam.id}>
                <CardContent className="flex flex-col gap-4 p-5">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6" />
                    <div>
                      <h3 className="font-semibold">{exam.subject}</h3>
                      <p className="text-sm text-muted-foreground">{exam.code}</p>
                    </div>
                    <Badge className="ml-auto">
                      {isRepeatScheduled ? "Repeat Scheduled" : exam.status}
                    </Badge>
                  </div>

                  {exam.status === "repeat" && !isRepeatScheduled && (
                    <Button onClick={() => handleOpenSchedule(exam)}>
                      <CalendarPlus className="mr-2 h-4 w-4" />
                      Schedule Repeat Exam
                    </Button>
                  )}

                  {isRepeatScheduled && (
                    <div className="text-sm text-muted-foreground">
                      {formatDate(isRepeatScheduled.date)} • {isRepeatScheduled.time} •{" "}
                      {isRepeatScheduled.venue}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>

      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Repeat Exam</DialogTitle>
            <DialogDescription>
              Select a time slot for {selectedExam?.subject}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {selectedExam?.availableSlots?.map((slot) => (
              <div
                key={slot.id}
                onClick={() => setSelectedSlot(slot.id)}
                className={`cursor-pointer rounded border p-3 ${
                  selectedSlot === slot.id ? "border-primary" : ""
                }`}
              >
                {formatDate(slot.date)} — {slot.time} — {slot.venue}
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button onClick={handleConfirmSchedule} disabled={selectedSlot === null}>
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function SchedulePage() {
  return (
    <Suspense fallback={null}>
      <ScheduleContent />
    </Suspense>
  )
}
