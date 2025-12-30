"use client"

import { useState } from "react"
import { Navbar } from "@/components/ui/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import {
  BookOpen,
  TrendingUp,
  TrendingDown,
  Award,
  Calendar,
  FileText,
  ArrowLeft,
  Target,
  BarChart3,
  Trophy,
  Gem,
  Medal,
  Star,
} from "lucide-react"

// Badge type definition
type BadgeType = "golden" | "diamond" | "silver" | "bronze" | null

interface StudentBadge {
  syllabusId: string
  syllabusName: string
  syllabusCode: string
  examName: string
  score: number
  badgeType: BadgeType
  date: string
}

// Mock data for syllabuses
const syllabuses = [
  { id: "cs101", name: "Computer Science Fundamentals", code: "CS101" },
  { id: "math201", name: "Advanced Mathematics", code: "MATH201" },
  { id: "phy102", name: "Physics Mechanics", code: "PHY102" },
  { id: "eng105", name: "English Communication", code: "ENG105" },
  { id: "chem101", name: "Chemistry Basics", code: "CHEM101" },
]

// Mock performance data for each syllabus
const performanceData: Record<
  string,
  {
    exams: Array<{
      id: string
      name: string
      date: string
      score: number
      maxScore: number
      percentage: number
      grade: string
      rank: number
      totalStudents: number
    }>
    chartData: Array<{ exam: string; score: number; average: number }>
    summary: {
      totalExams: number
      averageScore: number
      highestScore: number
      lowestScore: number
      trend: "up" | "down" | "stable"
      overallGrade: string
    }
  }
> = {
  cs101: {
    exams: [
      {
        id: "1",
        name: "Mid-Term Exam 2023",
        date: "Mar 15, 2023",
        score: 72,
        maxScore: 100,
        percentage: 72,
        grade: "B",
        rank: 45,
        totalStudents: 150,
      },
      {
        id: "2",
        name: "Final Exam 2023",
        date: "Jun 20, 2023",
        score: 78,
        maxScore: 100,
        percentage: 78,
        grade: "B+",
        rank: 38,
        totalStudents: 148,
      },
      {
        id: "3",
        name: "Mid-Term Exam 2024",
        date: "Mar 18, 2024",
        score: 85,
        maxScore: 100,
        percentage: 85,
        grade: "A-",
        rank: 22,
        totalStudents: 155,
      },
      {
        id: "4",
        name: "Final Exam 2024",
        date: "Jun 22, 2024",
        score: 91,
        maxScore: 100,
        percentage: 91,
        grade: "A",
        rank: 12,
        totalStudents: 152,
      },
    ],
    chartData: [
      { exam: "Mid-Term 2023", score: 72, average: 68 },
      { exam: "Final 2023", score: 78, average: 71 },
      { exam: "Mid-Term 2024", score: 85, average: 70 },
      { exam: "Final 2024", score: 91, average: 73 },
    ],
    summary: {
      totalExams: 4,
      averageScore: 81.5,
      highestScore: 91,
      lowestScore: 72,
      trend: "up",
      overallGrade: "A-",
    },
  },
  math201: {
    exams: [
      {
        id: "1",
        name: "Quiz 1 - 2023",
        date: "Feb 10, 2023",
        score: 65,
        maxScore: 100,
        percentage: 65,
        grade: "C+",
        rank: 78,
        totalStudents: 120,
      },
      {
        id: "2",
        name: "Mid-Term Exam 2023",
        date: "Apr 12, 2023",
        score: 70,
        maxScore: 100,
        percentage: 70,
        grade: "B-",
        rank: 62,
        totalStudents: 118,
      },
      {
        id: "3",
        name: "Final Exam 2023",
        date: "Jul 15, 2023",
        score: 74,
        maxScore: 100,
        percentage: 74,
        grade: "B",
        rank: 55,
        totalStudents: 115,
      },
      {
        id: "4",
        name: "Mid-Term Exam 2024",
        date: "Apr 10, 2024",
        score: 80,
        maxScore: 100,
        percentage: 80,
        grade: "B+",
        rank: 40,
        totalStudents: 125,
      },
    ],
    chartData: [
      { exam: "Quiz 1 2023", score: 65, average: 62 },
      { exam: "Mid-Term 2023", score: 70, average: 65 },
      { exam: "Final 2023", score: 74, average: 68 },
      { exam: "Mid-Term 2024", score: 80, average: 67 },
    ],
    summary: {
      totalExams: 4,
      averageScore: 72.25,
      highestScore: 80,
      lowestScore: 65,
      trend: "up",
      overallGrade: "B",
    },
  },
  phy102: {
    exams: [
      {
        id: "1",
        name: "Lab Practical 2023",
        date: "Mar 5, 2023",
        score: 88,
        maxScore: 100,
        percentage: 88,
        grade: "A",
        rank: 15,
        totalStudents: 100,
      },
      {
        id: "2",
        name: "Mid-Term Exam 2023",
        date: "Apr 20, 2023",
        score: 82,
        maxScore: 100,
        percentage: 82,
        grade: "A-",
        rank: 25,
        totalStudents: 98,
      },
      {
        id: "3",
        name: "Final Exam 2023",
        date: "Jul 25, 2023",
        score: 79,
        maxScore: 100,
        percentage: 79,
        grade: "B+",
        rank: 32,
        totalStudents: 95,
      },
    ],
    chartData: [
      { exam: "Lab Practical 2023", score: 88, average: 75 },
      { exam: "Mid-Term 2023", score: 82, average: 72 },
      { exam: "Final 2023", score: 79, average: 70 },
    ],
    summary: {
      totalExams: 3,
      averageScore: 83,
      highestScore: 88,
      lowestScore: 79,
      trend: "down",
      overallGrade: "A-",
    },
  },
  eng105: {
    exams: [
      {
        id: "1",
        name: "Writing Assessment 2023",
        date: "Feb 28, 2023",
        score: 85,
        maxScore: 100,
        percentage: 85,
        grade: "A-",
        rank: 20,
        totalStudents: 130,
      },
      {
        id: "2",
        name: "Mid-Term Exam 2023",
        date: "Apr 15, 2023",
        score: 87,
        maxScore: 100,
        percentage: 87,
        grade: "A",
        rank: 18,
        totalStudents: 128,
      },
      {
        id: "3",
        name: "Final Exam 2023",
        date: "Jul 10, 2023",
        score: 92,
        maxScore: 100,
        percentage: 92,
        grade: "A+",
        rank: 8,
        totalStudents: 125,
      },
    ],
    chartData: [
      { exam: "Writing 2023", score: 85, average: 78 },
      { exam: "Mid-Term 2023", score: 87, average: 76 },
      { exam: "Final 2023", score: 92, average: 77 },
    ],
    summary: {
      totalExams: 3,
      averageScore: 88,
      highestScore: 92,
      lowestScore: 85,
      trend: "up",
      overallGrade: "A",
    },
  },
  chem101: {
    exams: [
      {
        id: "1",
        name: "Lab Test 2024",
        date: "Feb 15, 2024",
        score: 76,
        maxScore: 100,
        percentage: 76,
        grade: "B+",
        rank: 42,
        totalStudents: 110,
      },
      {
        id: "2",
        name: "Mid-Term Exam 2024",
        date: "Apr 18, 2024",
        score: 82,
        maxScore: 100,
        percentage: 82,
        grade: "A-",
        rank: 30,
        totalStudents: 108,
      },
    ],
    chartData: [
      { exam: "Lab Test 2024", score: 76, average: 70 },
      { exam: "Mid-Term 2024", score: 82, average: 72 },
    ],
    summary: {
      totalExams: 2,
      averageScore: 79,
      highestScore: 82,
      lowestScore: 76,
      trend: "up",
      overallGrade: "B+",
    },
  },
}

// Function to determine badge type based on score
function getBadgeType(score: number): BadgeType {
  if (score > 90) return "golden"
  if (score > 80) return "diamond"
  if (score > 70) return "silver"
  if (score >= 60) return "bronze"
  return null
}

// Function to get badge rank for sorting (lower = better)
function getBadgeRank(badgeType: BadgeType): number {
  switch (badgeType) {
    case "golden":
      return 1
    case "diamond":
      return 2
    case "silver":
      return 3
    case "bronze":
      return 4
    default:
      return 5
  }
}

// Generate all badges for the student
function generateStudentBadges(): StudentBadge[] {
  const badges: StudentBadge[] = []

  for (const syllabus of syllabuses) {
    const data = performanceData[syllabus.id]
    for (const exam of data.exams) {
      const badgeType = getBadgeType(exam.percentage)
      if (badgeType) {
        badges.push({
          syllabusId: syllabus.id,
          syllabusName: syllabus.name,
          syllabusCode: syllabus.code,
          examName: exam.name,
          score: exam.percentage,
          badgeType,
          date: exam.date,
        })
      }
    }
  }

  // Sort badges by rank (best first)
  return badges.sort((a, b) => getBadgeRank(a.badgeType) - getBadgeRank(b.badgeType))
}

// Badge component
function BadgeDisplay({ badge }: { badge: StudentBadge }) {
  const getBadgeStyles = () => {
    switch (badge.badgeType) {
      case "golden":
        return {
          bg: "bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600",
          ring: "ring-yellow-400/50",
          icon: <Trophy className="h-6 w-6 text-yellow-900" />,
          label: "Golden Badge",
          textColor: "text-yellow-900",
        }
      case "diamond":
        return {
          bg: "bg-gradient-to-br from-cyan-300 via-blue-400 to-indigo-500",
          ring: "ring-cyan-400/50",
          icon: <Gem className="h-6 w-6 text-white" />,
          label: "Diamond Badge",
          textColor: "text-white",
        }
      case "silver":
        return {
          bg: "bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500",
          ring: "ring-slate-400/50",
          icon: <Medal className="h-6 w-6 text-slate-800" />,
          label: "Silver Badge",
          textColor: "text-slate-800",
        }
      case "bronze":
        return {
          bg: "bg-gradient-to-br from-orange-400 via-orange-500 to-orange-700",
          ring: "ring-orange-400/50",
          icon: <Star className="h-6 w-6 text-orange-900" />,
          label: "Bronze Badge",
          textColor: "text-orange-900",
        }
      default:
        return null
    }
  }

  const styles = getBadgeStyles()
  if (!styles) return null

  return (
    <div className="group relative flex flex-col items-center">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-full ${styles.bg} ring-4 ${styles.ring} shadow-lg transition-transform group-hover:scale-110`}
      >
        {styles.icon}
        <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-bold text-foreground shadow-md">
          {badge.score}%
        </div>
      </div>
      <div className="mt-2 text-center">
        <p
          className={`text-xs font-semibold ${styles.textColor === "text-white" ? "text-foreground" : styles.textColor}`}
        >
          {styles.label}
        </p>
        <p className="text-[10px] text-muted-foreground max-w-20 truncate" title={badge.syllabusCode}>
          {badge.syllabusCode}
        </p>
        <p className="text-[10px] text-muted-foreground max-w-20 truncate" title={badge.examName}>
          {badge.examName.split(" ").slice(0, 2).join(" ")}
        </p>
      </div>
    </div>
  )
}

// Badge component - Simplified for summary display with count
function BadgeSummaryDisplay({
  badgeType,
  count,
}: {
  badgeType: "golden" | "diamond" | "silver" | "bronze"
  count: number
}) {
  const getBadgeStyles = () => {
    switch (badgeType) {
      case "golden":
        return {
          bg: "bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600",
          ring: "ring-yellow-400/50",
          icon: <Trophy className="h-6 w-6 text-yellow-900" />,
          label: "GOLDEN Badge",
        }
      case "diamond":
        return {
          bg: "bg-gradient-to-br from-cyan-300 via-blue-400 to-indigo-500",
          ring: "ring-cyan-400/50",
          icon: <Gem className="h-6 w-6 text-white" />,
          label: "DIAMOND Badge",
        }
      case "silver":
        return {
          bg: "bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500",
          ring: "ring-slate-400/50",
          icon: <Medal className="h-6 w-6 text-slate-800" />,
          label: "SILVER Badge",
        }
      case "bronze":
        return {
          bg: "bg-gradient-to-br from-orange-400 via-orange-500 to-orange-700",
          ring: "ring-orange-400/50",
          icon: <Star className="h-6 w-6 text-orange-900" />,
          label: "BRONZE Badge",
        }
    }
  }

  const styles = getBadgeStyles()

  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-full ${styles.bg} ring-4 ${styles.ring} shadow-lg`}
      >
        {styles.icon}
      </div>
      <p className="mt-2 text-2xl font-bold text-foreground">{count}</p>
      <p className="text-xs font-semibold text-muted-foreground">{styles.label}</p>
    </div>
  )
}

function InlineBadgeIcon({ badgeType }: { badgeType: BadgeType }) {
  if (!badgeType) return null

  const getBadgeStyles = () => {
    switch (badgeType) {
      case "golden":
        return {
          bg: "bg-gradient-to-br from-yellow-400 to-amber-600",
          icon: <Trophy className="h-3 w-3 text-yellow-900" />,
        }
      case "diamond":
        return {
          bg: "bg-gradient-to-br from-cyan-300 to-indigo-500",
          icon: <Gem className="h-3 w-3 text-white" />,
        }
      case "silver":
        return {
          bg: "bg-gradient-to-br from-slate-300 to-slate-500",
          icon: <Medal className="h-3 w-3 text-slate-800" />,
        }
      case "bronze":
        return {
          bg: "bg-gradient-to-br from-orange-400 to-orange-700",
          icon: <Star className="h-3 w-3 text-orange-900" />,
        }
      default:
        return null
    }
  }

  const styles = getBadgeStyles()
  if (!styles) return null

  return (
    <div className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${styles.bg}`}>{styles.icon}</div>
  )
}

function getGradeColor(grade: string) {
  if (grade.startsWith("A")) return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
  if (grade.startsWith("B")) return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
  if (grade.startsWith("C")) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
  return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
}

export default function SyllabusPage() {
  const [selectedSyllabus, setSelectedSyllabus] = useState<string | null>(null)
  const studentBadges = generateStudentBadges()

  const selectedData = selectedSyllabus ? performanceData[selectedSyllabus] : null
  const selectedSyllabusInfo = syllabuses.find((s) => s.id === selectedSyllabus)

  // Get badges for selected syllabus
  const selectedSyllabusBadges = selectedSyllabus ? studentBadges.filter((b) => b.syllabusId === selectedSyllabus) : []

  const totalPercentage = selectedData ? selectedData.exams.reduce((sum, exam) => sum + exam.percentage, 0) : 0

  // Count badges by type
  const badgeCounts = {
    golden: studentBadges.filter((b) => b.badgeType === "golden").length,
    diamond: studentBadges.filter((b) => b.badgeType === "diamond").length,
    silver: studentBadges.filter((b) => b.badgeType === "silver").length,
    bronze: studentBadges.filter((b) => b.badgeType === "bronze").length,
  }

  const selectedBadgeCounts = {
    golden: selectedSyllabusBadges.filter((b) => b.badgeType === "golden").length,
    diamond: selectedSyllabusBadges.filter((b) => b.badgeType === "diamond").length,
    silver: selectedSyllabusBadges.filter((b) => b.badgeType === "silver").length,
    bronze: selectedSyllabusBadges.filter((b) => b.badgeType === "bronze").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Card className="mb-8 overflow-hidden">
          <CardHeader className="bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 border-b">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Your Achievement Badges
              </CardTitle>
              <CardDescription>Badges earned based on your exam performance across all subjects</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            {studentBadges.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-12">
                {badgeCounts.golden > 0 && <BadgeSummaryDisplay badgeType="golden" count={badgeCounts.golden} />}
                {badgeCounts.diamond > 0 && <BadgeSummaryDisplay badgeType="diamond" count={badgeCounts.diamond} />}
                {badgeCounts.silver > 0 && <BadgeSummaryDisplay badgeType="silver" count={badgeCounts.silver} />}
                {badgeCounts.bronze > 0 && <BadgeSummaryDisplay badgeType="bronze" count={badgeCounts.bronze} />}
              </div>
            ) : (
              <div className="py-8 text-center">
                <Award className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-2 text-muted-foreground">No badges earned yet. Score 60% or above to earn badges!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {!selectedSyllabus ? (
          <>
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Syllabus & Results</h1>
              <p className="mt-2 text-muted-foreground">
                View all your subjects, exams, results, and achievements in one place.
              </p>
            </div>

            {/* Syllabus Selection Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {syllabuses.map((syllabus) => {
                const data = performanceData[syllabus.id]
                const syllabusBadges = studentBadges.filter((b) => b.syllabusId === syllabus.id)
                return (
                  <Card
                    key={syllabus.id}
                    className="group cursor-pointer transition-all hover:border-primary hover:shadow-lg"
                    onClick={() => setSelectedSyllabus(syllabus.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2 font-mono text-xs">
                            {syllabus.code}
                          </Badge>
                          <CardTitle className="text-lg">{syllabus.name}</CardTitle>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">Exams Taken</p>
                          <p className="text-2xl font-bold">{data.summary.totalExams}</p>
                        </div>
                        <div className="space-y-1 text-right">
                          <p className="text-sm text-muted-foreground">Overall Grade</p>
                          <Badge className={`text-lg px-3 py-1 ${getGradeColor(data.summary.overallGrade)}`}>
                            {data.summary.overallGrade}
                          </Badge>
                        </div>
                      </div>

                      {/* Mini badge display */}
                      {syllabusBadges.length > 0 && (
                        <div className="mt-4 flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">Badges:</span>
                          <div className="flex gap-1">
                            {syllabusBadges.slice(0, 4).map((badge, i) => {
                              const colors: Record<string, string> = {
                                golden: "bg-gradient-to-br from-yellow-400 to-amber-600",
                                diamond: "bg-gradient-to-br from-cyan-300 to-indigo-500",
                                silver: "bg-gradient-to-br from-slate-300 to-slate-500",
                                bronze: "bg-gradient-to-br from-orange-400 to-orange-700",
                              }
                              return (
                                <div
                                  key={i}
                                  className={`h-5 w-5 rounded-full ${colors[badge.badgeType || ""]}`}
                                  title={`${badge.badgeType} - ${badge.score}%`}
                                />
                              )
                            })}
                            {syllabusBadges.length > 4 && (
                              <span className="text-xs text-muted-foreground">+{syllabusBadges.length - 4}</span>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Average: {data.summary.averageScore}%</span>
                        {data.summary.trend === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {data.summary.trend === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </>
        ) : (
          <>
            {/* Selected Syllabus View */}
            <div className="mb-8">
              <Button
                variant="ghost"
                onClick={() => setSelectedSyllabus(null)}
                className="mb-4 -ml-2 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to All Subjects
              </Button>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <Badge variant="outline" className="mb-1 font-mono text-xs">
                    {selectedSyllabusInfo?.code}
                  </Badge>
                  <h1 className="text-2xl font-bold tracking-tight text-foreground">{selectedSyllabusInfo?.name}</h1>
                </div>
              </div>
            </div>

            {selectedSyllabusBadges.length > 0 && (
              <Card className="mb-6">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    Badges Earned in {selectedSyllabusInfo?.code}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap justify-center gap-10">
                    {selectedBadgeCounts.golden > 0 && (
                      <BadgeSummaryDisplay badgeType="golden" count={selectedBadgeCounts.golden} />
                    )}
                    {selectedBadgeCounts.diamond > 0 && (
                      <BadgeSummaryDisplay badgeType="diamond" count={selectedBadgeCounts.diamond} />
                    )}
                    {selectedBadgeCounts.silver > 0 && (
                      <BadgeSummaryDisplay badgeType="silver" count={selectedBadgeCounts.silver} />
                    )}
                    {selectedBadgeCounts.bronze > 0 && (
                      <BadgeSummaryDisplay badgeType="bronze" count={selectedBadgeCounts.bronze} />
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Stats Cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <Card className="bg-linear-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                      <Target className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Percentage</p>
                      <p className="text-3xl font-bold text-foreground">{totalPercentage}%</p>
                      <p className="text-xs text-muted-foreground">Sum of {selectedData?.summary.totalExams} exams</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-linear-to-br from-blue-500/5 to-blue-500/10 border-blue-500/20">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/20">
                      <BarChart3 className="h-7 w-7 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Average Percentage</p>
                      <p className="text-3xl font-bold text-foreground">{selectedData?.summary.averageScore}%</p>
                      <p className="text-xs text-muted-foreground">Grade: {selectedData?.summary.overallGrade}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className={`bg-linear-to-br ${
                  selectedData?.summary.trend === "up"
                    ? "from-green-500/5 to-green-500/10 border-green-500/20"
                    : selectedData?.summary.trend === "down"
                      ? "from-red-500/5 to-red-500/10 border-red-500/20"
                      : "from-blue-500/5 to-blue-500/10 border-blue-500/20"
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full ${
                        selectedData?.summary.trend === "up"
                          ? "bg-green-500/20"
                          : selectedData?.summary.trend === "down"
                            ? "bg-red-500/20"
                            : "bg-blue-500/20"
                      }`}
                    >
                      {selectedData?.summary.trend === "up" && <TrendingUp className="h-7 w-7 text-green-600" />}
                      {selectedData?.summary.trend === "down" && <TrendingDown className="h-7 w-7 text-red-600" />}
                      {selectedData?.summary.trend === "stable" && <Award className="h-7 w-7 text-blue-600" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Performance Trend</p>
                      <p
                        className={`text-2xl font-bold ${
                          selectedData?.summary.trend === "up"
                            ? "text-green-600"
                            : selectedData?.summary.trend === "down"
                              ? "text-red-600"
                              : "text-blue-600"
                        }`}
                      >
                        {selectedData?.summary.trend === "up" && "Improving"}
                        {selectedData?.summary.trend === "down" && "Declining"}
                        {selectedData?.summary.trend === "stable" && "Stable"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Best: {selectedData?.summary.highestScore}% | Lowest: {selectedData?.summary.lowestScore}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Chart */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Performance Over Time
                </CardTitle>
                <CardDescription>Your scores compared to class average across all exams</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    score: {
                      label: "Your Score",
                      color: "#0d9488",
                    },
                    average: {
                      label: "Class Average",
                      color: "#94a3b8",
                    },
                  }}
                  className="h-87.5 w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedData?.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis
                        dataKey="exam"
                        tick={{ fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        className="text-muted-foreground"
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        className="text-muted-foreground"
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#0d9488"
                        strokeWidth={3}
                        dot={{ fill: "#0d9488", strokeWidth: 2, r: 5 }}
                        activeDot={{ r: 7, strokeWidth: 2 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="average"
                        stroke="#94a3b8"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ fill: "#94a3b8", strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Detailed Exam Results
                </CardTitle>
                <CardDescription>Complete breakdown of all your previous exams</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exam Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-center">Score</TableHead>
                        <TableHead className="text-center">Percentage</TableHead>
                        <TableHead className="text-center">Grade</TableHead>
                        <TableHead className="text-center">Rank</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedData?.exams.map((exam) => {
                        const badgeType = getBadgeType(exam.percentage)
                        return (
                          <TableRow key={exam.id}>
                            <TableCell className="font-medium">{exam.name}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                {exam.date}
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              {exam.score}/{exam.maxScore}
                            </TableCell>
                            <TableCell className="text-center font-semibold">{exam.percentage}%</TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-2">
                                <InlineBadgeIcon badgeType={badgeType} />
                                <Badge className={getGradeColor(exam.grade)}>{exam.grade}</Badge>
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              {exam.rank}/{exam.totalStudents}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Written Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Performance Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  In <span className="font-semibold text-foreground">{selectedSyllabusInfo?.name}</span>, you have
                  completed <span className="font-semibold text-foreground">{selectedData?.summary.totalExams}</span>{" "}
                  exams with an overall grade of{" "}
                  <span className="font-semibold text-foreground">{selectedData?.summary.overallGrade}</span>. Your
                  average score is{" "}
                  <span className="font-semibold text-foreground">{selectedData?.summary.averageScore}%</span>, with
                  your highest performance at{" "}
                  <span className="font-semibold text-green-600">{selectedData?.summary.highestScore}%</span> and lowest
                  at <span className="font-semibold text-foreground">{selectedData?.summary.lowestScore}%</span>.
                  {selectedData?.summary.trend === "up" && (
                    <span>
                      {" "}
                      Your performance shows a{" "}
                      <span className="font-semibold text-green-600">positive upward trend</span>, indicating consistent
                      improvement over time. Keep up the excellent work!
                    </span>
                  )}
                  {selectedData?.summary.trend === "down" && (
                    <span>
                      {" "}
                      Your performance shows a <span className="font-semibold text-red-600">declining trend</span>.
                      Consider seeking additional support or reviewing study strategies to improve in future exams.
                    </span>
                  )}
                  {selectedData?.summary.trend === "stable" && (
                    <span>
                      {" "}
                      Your performance has been <span className="font-semibold text-blue-600">consistently stable</span>
                      . You&apos;re maintaining a solid performance level across exams.
                    </span>
                  )}
                  {selectedSyllabusBadges.length > 0 && (
                    <span>
                      {" "}
                      You have earned{" "}
                      <span className="font-semibold text-foreground">{selectedSyllabusBadges.length}</span> badge
                      {selectedSyllabusBadges.length > 1 ? "s" : ""} in this subject, demonstrating your dedication to
                      academic excellence.
                    </span>
                  )}
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}
