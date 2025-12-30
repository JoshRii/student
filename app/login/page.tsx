"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ClipboardList,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  UserCog,
  Award as IdCard,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

type LoginType = "student" | "teacher"

export default function LoginPage() {
  const router = useRouter()
  const [loginType, setLoginType] = useState<LoginType>("student")
  const [showPassword, setShowPassword] = useState(false)

  const [studentId, setStudentId] = useState("")
  const [studentEmail, setStudentEmail] = useState("")
  const [staffId, setStaffId] = useState("")
  const [staffEmail, setStaffEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login
    setTimeout(() => {
      setIsLoading(false)
      router.push("/")
    }, 1500)
  }

  const handleLoginTypeChange = (type: LoginType) => {
    setLoginType(type)
    setStudentId("")
    setStudentEmail("")
    setStaffId("")
    setStaffEmail("")
    setPassword("")
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Side - Login Form */}
      <div className="flex w-full flex-col justify-center px-4 py-12 sm:px-6 lg:w-1/2 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          {/* Logo */}
          <Link href="/" className="mb-8 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <ClipboardList className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-foreground">ExamPortal</span>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to access your exam portal and manage your registrations
            </p>
          </div>

          <div className="mb-6 flex gap-2 rounded-lg bg-muted p-1">
            <button
              type="button"
              onClick={() => handleLoginTypeChange("student")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all ${
                loginType === "student"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              Student
            </button>
            <button
              type="button"
              onClick={() => handleLoginTypeChange("teacher")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all ${
                loginType === "teacher"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <UserCog className="h-4 w-4" />
              Teacher / Tutor
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {loginType === "student" ? (
              <>
                {/* Student ID */}
                <div className="space-y-2">
                  <Label htmlFor="studentId">Student ID</Label>
                  <div className="relative">
                    <IdCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="studentId"
                      type="text"
                      placeholder="STU-2024-001234"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Student Email */}
                <div className="space-y-2">
                  <Label htmlFor="studentEmail">Student Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="studentEmail"
                      type="email"
                      placeholder="rahul.sharma@student.edu"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Staff ID */}
                <div className="space-y-2">
                  <Label htmlFor="staffId">Staff ID</Label>
                  <div className="relative">
                    <IdCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="staffId"
                      type="text"
                      placeholder="STAFF-2024-001234"
                      value={staffId}
                      onChange={(e) => setStaffId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Staff Email */}
                <div className="space-y-2">
                  <Label htmlFor="staffEmail">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="staffEmail"
                      type="email"
                      placeholder="professor.kumar@school.edu"
                      value={staffEmail}
                      onChange={(e) => setStaffEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* Password - common for both */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-xs text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                "Signing in..."
              ) : (
                <>
                  Sign in as {loginType === "student" ? "Student" : "Teacher"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          {/* Sign Up Link - only for students */}
          {loginType === "student" && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {"Don't have an account?"}
                <Link href="/register" className="ml-1 font-medium text-primary hover:underline">
                  Register now
                </Link>
              </p>
            </div>
          )}

          {loginType === "teacher" && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Teacher accounts are created by administration.
                <Link href="/help" className="ml-1 font-medium text-primary hover:underline">
                  Contact support
                </Link>
              </p>
            </div>
          )}

          {/* Help Link */}
          <div className="mt-8 text-center">
            <Link href="/help" className="text-sm text-muted-foreground hover:text-foreground">
              Need help? Contact support
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Decorative */}
      <div className="relative hidden bg-linear-to-br from-primary/10 via-primary/5 to-background lg:block lg:w-1/2">
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-lg space-y-6">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground">
              Your gateway to <span className="text-primary">academic excellence</span>
            </h2>
            <div className="space-y-4">
              <Card className="border-primary/20 bg-background/50 p-4 backdrop-blur">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <ClipboardList className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Easy Registration</h3>
                    <p className="text-sm text-muted-foreground">Register for exams in just a few clicks</p>
                  </div>
                </div>
              </Card>
              <Card className="border-primary/20 bg-background/50 p-4 backdrop-blur">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Real-time Updates</h3>
                    <p className="text-sm text-muted-foreground">Get instant notifications about your exams</p>
                  </div>
                </div>
              </Card>
              <Card className="border-primary/20 bg-background/50 p-4 backdrop-blur">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Lock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Secure & Reliable</h3>
                    <p className="text-sm text-muted-foreground">Your data is protected with industry standards</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
