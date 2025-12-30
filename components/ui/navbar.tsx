"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  Menu,
  X,
  ClipboardList,
  FileText,
  Calendar,
  Bell,
  Search,
  ChevronDown,
  HelpCircle,
  LogOut,
  Settings,
  UserIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const mockStudent = {
  name: "Joshua Riiny",
  email: "joshua.riiny@student.edu",
  rollNumber: "2024CS1045",
  avatar: "/student.jpg",
  isLoggedIn: true, // Toggle this to see login/avatar states
}

const navigation = [
  { name: "Exams", href: "/exams", icon: ClipboardList },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Results", href: "/results", icon: FileText },
]

const resourcesDropdown = [
  { name: "Exam Guidelines", href: "/guidelines" },
  { name: "Syllabus", href: "/syllabus" },
  { name: "Fee Structure", href: "/fees" },
  { name: "Downloads", href: "/downloads" },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const student = mockStudent
  const router = useRouter()

  const handleLogout = () => {
    setMobileMenuOpen(false)
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <ClipboardList className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">ExamPortal</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <item.icon className="h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100" />
              {item.name}
            </Link>
          ))}

          {/* Resources Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="group flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                Resources
                <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-data-[state=open]:rotate-180" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-44">
              {resourcesDropdown.map((item) => (
                <DropdownMenuItem key={item.name} asChild>
                  <Link href={item.href} className="cursor-pointer">
                    {item.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/help"
            className="group flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <HelpCircle className="h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100" />
            Help
          </Link>
        </div>

        {/* Right Side Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Search className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </Button>

          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
            <span className="sr-only">Notifications</span>
          </Button>

          <div className="mx-2 h-5 w-px bg-border" />

          {student.isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 rounded-full p-1 pr-3 transition-colors hover:bg-secondary">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-primary/20">
                    <Image
                      src={student.avatar || "/placeholder.svg"}
                      alt={student.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="hidden text-left lg:block">
                    <p className="text-sm font-medium text-foreground">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.rollNumber}</p>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-foreground">{student.name}</p>
                  <p className="text-xs text-muted-foreground">{student.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <UserIcon className="mr-2 h-4 w-4" />
                    My Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/my-exams" className="cursor-pointer">
                    <ClipboardList className="mr-2 h-4 w-4" />
                    My Registrations
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
                <Link href="/login">
                  <UserIcon className="mr-1.5 h-4 w-4" />
                  Login
                </Link>
              </Button>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Register Now
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out md:hidden",
          mobileMenuOpen ? "max-h-150 border-t border-border/50" : "max-h-0",
        )}
      >
        <div className="space-y-1 px-4 py-4">
          {student.isLoggedIn && (
            <div className="mb-4 flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-primary/20">
                <Image src={student.avatar || "/placeholder.svg"} alt={student.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-medium text-foreground">{student.name}</p>
                <p className="text-xs text-muted-foreground">{student.rollNumber}</p>
              </div>
            </div>
          )}

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}

          {student.isLoggedIn && (
            <>
              <Link
                href="/profile"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <UserIcon className="h-4 w-4" />
                My Profile
              </Link>
              <Link
                href="/my-exams"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ClipboardList className="h-4 w-4" />
                My Registrations
              </Link>
            </>
          )}

          <Link
            href="/help"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            onClick={() => setMobileMenuOpen(false)}
          >
            <HelpCircle className="h-4 w-4" />
            Help
          </Link>

          <div className="py-2">
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Resources</p>
            {resourcesDropdown.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="space-y-2 border-t border-border/50 pt-4">
            {student.isLoggedIn ? (
              <Button
                variant="outline"
                onClick={handleLogout}
                className="w-full justify-center text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
              >
                <LogOut className="mr-1.5 h-4 w-4" />
                Logout
              </Button>
            ) : (
              <>
                <Button variant="outline" className="w-full justify-center bg-transparent" asChild>
                  <Link href="/login">
                    <UserIcon className="mr-1.5 h-4 w-4" />
                    Login
                  </Link>
                </Button>
                <Button className="w-full justify-center bg-primary text-primary-foreground hover:bg-primary/90">
                  Register Now
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
