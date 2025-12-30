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

/* ---------- TYPES ---------- */
type Slot = {
  id: number
  date: string
  time: string
  venue: string
}

/* ---------- MOCK DATA ---------- */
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
    previousResult: { score: 78, grade: "B+", passed: true },
  },
  {
    id: "chemistry",
    subject: "Chemistry",
    code: "CHEM303",
    status: "repeat",
    upcomingExam: null,
    previousResult: { score: 32, grade: "F", passed: false },
    availableSlots: [
      { id: 1, date: "2025-02-20", time: "09:00 AM - 12:00 PM", venue: "Hall C" },
      { id: 2, date: "2025-02-22", time: "02:00 PM - 05:00 PM", venue: "Hall D" },
    ] as Slot[],
  },
]

/* ---------- HELPERS ---------- */
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

const getDaysUntil = (d: string) =>
  Math.ceil((new Date(d).getTime() - Date.now()) / (1000 * 60 * 60 * 24))

/* ---------- COMPONENT ---------- */
function ScheduleContent() {
  const searchParams = useSearchParams()
  const filterParam = searchParams.get("filter")

  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false)
  const [selectedExam, setSelectedExam] = useState<(typeof scheduledExams)[0] | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null)

  // ✅ CORRECT STATE
  const [scheduledRepeats, setScheduledRepeats] = useState<Record<string, Slot>>({})

  const [activeFilter, setActiveFilter] =
    useState<"all" | "scheduled" | "repeat" | "completed">("all")

  useEffect(() => {
    if (filterParam === "repeat" || filterParam === "scheduled" || filterParam === "completed") {
      setActiveFilter(filterParam)
    }
  }, [filterParam])

  const handleConfirmSchedule = () => {
    if (selectedExam && selectedSlot !== null) {
      const slot = selectedExam.availableSlots?.find(s => s.id === selectedSlot)
      if (slot) {
        setScheduledRepeats(prev => ({
          ...prev,
          [selectedExam.id]: slot,
        }))
      }
    }
    setScheduleDialogOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        {scheduledExams.map(exam => {
          const isRepeatScheduled = scheduledRepeats[exam.id]

          return (
            <Card key={exam.id}>
              <CardContent className="p-5">
                <h3>{exam.subject}</h3>

                {exam.status === "repeat" && !isRepeatScheduled && (
                  <Button onClick={() => setScheduleDialogOpen(true)}>
                    Schedule Repeat
                  </Button>
                )}

                {isRepeatScheduled && (
                  <p>
                    {formatDate(isRepeatScheduled.date)} •{" "}
                    {getDaysUntil(isRepeatScheduled.date)} days left
                  </p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </main>

      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent>
          <DialogFooter>
            <Button onClick={handleConfirmSchedule}>Confirm</Button>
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
