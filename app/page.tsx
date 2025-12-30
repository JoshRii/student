import { Navbar } from "@/components/ui/navbar"
import { ClipboardList, Calendar, FileText, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const studentExamStatus = {
  hasRepeatExams: true, // Set to false to hide the Register for Exam button
  repeatCount: 2,
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section - updated for exam registration */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <CheckCircle className="h-4 w-4" />
            Registration Open for 2025 Exams
          </div>
          <h1 className="text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Student Exam <span className="text-primary">Registration Portal</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Register for your upcoming exams, check schedules, download admit cards, and view results - all in one
            secure platform.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            {studentExamStatus.hasRepeatExams ? (
              <Button asChild size="lg" className="bg-amber-600 text-white hover:bg-amber-700">
                <Link href="/schedule?filter=repeat">
                  Register for Repeat Exam ({studentExamStatus.repeatCount})
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/schedule">
                  View Exam Schedule
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
            <Button variant="outline" size="lg">
              Check Eligibility
            </Button>
          </div>
        </div>

        {/* Feature Cards - updated for exam context */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: ClipboardList,
              title: "Exam Registration",
              description: "Register for upcoming semester exams, entrance tests, and certification exams online.",
            },
            {
              icon: Calendar,
              title: "Exam Schedule",
              description: "View detailed exam timetables, seat arrangements, and important dates.",
            },
            {
              icon: FileText,
              title: "Results & Downloads",
              description: "Access your results, download admit cards, and get official transcripts.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-card-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
