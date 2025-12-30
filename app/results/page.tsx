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
} from "lucide-react"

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
        score: 86,
        maxScore: 100,
        percentage: 86,
        grade: "A",
        rank: 19,
        totalStudents: 125,
      },
    ],
    chartData: [
      { exam: "Writing 2023", score: 85, average: 78 },
      { exam: "Mid-Term 2023", score: 87, average: 76 },
      { exam: "Final 2023", score: 86, average: 77 },
    ],
    summary: {
      totalExams: 3,
      averageScore: 86,
      highestScore: 87,
      lowestScore: 85,
      trend: "stable",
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

function getGradeColor(grade: string) {
  if (grade.startsWith("A")) return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
  if (grade.startsWith("B")) return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
  if (grade.startsWith("C")) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
  return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
}

export default function ResultsPage() {
  const [selectedSyllabus, setSelectedSyllabus] = useState<string | null>(null)

  const selectedData = selectedSyllabus ? performanceData[selectedSyllabus] : null
  const selectedSyllabusInfo = syllabuses.find((s) => s.id === selectedSyllabus)

  const totalPercentage = selectedData ? selectedData.exams.reduce((sum, exam) => sum + exam.percentage, 0) : 0

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!selectedSyllabus ? (
          <>
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Exam Results</h1>
              <p className="mt-2 text-muted-foreground">
                View your performance across different subjects and track your progress over time.
              </p>
            </div>

            {/* Syllabus Selection Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {syllabuses.map((syllabus) => {
                const data = performanceData[syllabus.id]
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

            {/* Detailed Results Table */}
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
                      {selectedData?.exams.map((exam) => (
                        <TableRow key={exam.id}>
                          <TableCell className="font-medium">{exam.name}</TableCell>
                          <TableCell>
                            <span className="flex items-center gap-1.5 text-muted-foreground">
                              <Calendar className="h-3.5 w-3.5" />
                              {exam.date}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="font-semibold">{exam.score}</span>
                            <span className="text-muted-foreground">/{exam.maxScore}</span>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="h-2 w-16 overflow-hidden rounded-full bg-muted">
                                <div
                                  className="h-full rounded-full bg-primary transition-all"
                                  style={{ width: `${exam.percentage}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium">{exam.percentage}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge className={getGradeColor(exam.grade)}>{exam.grade}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="font-semibold">{exam.rank}</span>
                            <span className="text-muted-foreground">/{exam.totalStudents}</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Written Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Performance Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-border bg-muted/30 p-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    In <strong className="text-foreground">{selectedSyllabusInfo?.name}</strong>, you have completed{" "}
                    <strong className="text-foreground">{selectedData?.summary.totalExams} exams</strong> with a total
                    accumulated percentage of <strong className="text-foreground">{totalPercentage}%</strong> and an
                    average score of <strong className="text-foreground">{selectedData?.summary.averageScore}%</strong>.
                    Your highest score was{" "}
                    <strong className="text-foreground">{selectedData?.summary.highestScore}%</strong> and your lowest
                    was <strong className="text-foreground">{selectedData?.summary.lowestScore}%</strong>.
                    {selectedData?.summary.trend === "up" && (
                      <>
                        {" "}
                        Your performance is <strong className="text-green-600">improving</strong> over time, showing
                        consistent progress from your first exam to your most recent one. Keep up the excellent work!
                      </>
                    )}
                    {selectedData?.summary.trend === "down" && (
                      <>
                        {" "}
                        Your performance shows a <strong className="text-red-600">declining trend</strong> over recent
                        exams. Consider reviewing the material, attending extra classes, or seeking additional help from
                        instructors.
                      </>
                    )}
                    {selectedData?.summary.trend === "stable" && (
                      <>
                        {" "}
                        Your performance has been <strong className="text-blue-600">consistent</strong> across all
                        exams, maintaining a steady level of achievement. Great job keeping your standards high!
                      </>
                    )}
                  </p>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}
