"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Clock, Trophy, BarChart3, UserIcon, LogOut } from "lucide-react"
import ExamInterface from "@/components/exam-interface"
import Leaderboard from "@/components/leaderboard"
import ReviewSystem from "@/components/review-system"
import ResultsDisplay from "@/components/results-display"
import { AuthDialog } from "@/components/auth-dialog"
import { getCurrentUser, signOut } from "@/lib/auth"
import type { ExamSession } from "@/lib/questions"

type AppState = "home" | "exam" | "results" | "leaderboard" | "review"
type AppUser = { name: string; examsTaken: number; bestScore: number }

export default function HomePage() {
  const [currentState, setCurrentState] = useState<AppState>("home")
  const [currentSession, setCurrentSession] = useState<ExamSession | null>(null)
  const [user, setUser] = useState<AppUser | null>(null)
  const [showAuthDialog, setShowAuthDialog] = useState(false)

  useEffect(() => {
    const refreshUserData = () => {
      const currentUser = getCurrentUser()
      setUser(currentUser)
    }

    refreshUserData()

    // Listen for storage changes to sync across tabs
    const handleStorageChange = () => {
      refreshUserData()
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [currentState])

  const handleStartExam = () => {
    if (!user) {
      setShowAuthDialog(true)
      return
    }
    setCurrentState("exam")
  }

  const handleExamComplete = (session: ExamSession) => {
    setCurrentSession(session)
    setCurrentState("results")
  }

  const handleBackToHome = () => {
    setCurrentState("home")
    setCurrentSession(null)
    const currentUser = getCurrentUser()
    setUser(currentUser)
  }

  const handleAuthSuccess = () => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
  }

  const handleSignOut = () => {
    signOut()
    setUser(null)
    setCurrentState("home")
  }

  if (currentState === "exam") {
    return <ExamInterface onComplete={handleExamComplete} onBack={handleBackToHome} />
  }

  if (currentState === "results" && currentSession) {
    return (
      <ResultsDisplay
        session={currentSession}
        onReview={() => setCurrentState("review")}
        onLeaderboard={() => setCurrentState("leaderboard")}
        onRetakeExam={handleBackToHome}
      />
    )
  }

  if (currentState === "leaderboard") {
    return <Leaderboard onBack={handleBackToHome} />
  }

  if (currentState === "review" && currentSession) {
    return <ReviewSystem session={currentSession} onBack={handleBackToHome} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="text-center flex-1">
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">
                UNILAG PUTME CBT Practice
              </h1>
              <p className="text-muted-foreground text-lg">
                Professional Computer-Based Test preparation for UNILAG Post-UTME aspirants
              </p>
            </div>

            {/* User Section */}
            <div className="flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-semibold text-sm">{user.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {user.examsTaken} exams • Best: {user.bestScore}%
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button variant="outline" onClick={() => setShowAuthDialog(true)}>
                  <UserIcon className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-heading">
              {user ? `Welcome back, ${user.name.split(" ")[0]}!` : "Welcome to Your CBT Practice Platform"}
            </CardTitle>
            <CardDescription className="text-lg">
              {user
                ? `You've taken ${user.examsTaken} practice exams. Ready for another?`
                : "Prepare for your UNILAG Post-UTME with our comprehensive practice tests"}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={handleStartExam} size="lg" className="text-lg px-8 py-3">
              {user ? "Start Practice Exam" : "Sign In to Start Exam"}
            </Button>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-semibold mb-2">40 Questions</h3>
              <p className="text-sm text-muted-foreground">
                20 English, 10 Mathematics, 10 General Paper questions per session
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <Clock className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="font-heading font-semibold mb-2">30 Minutes</h3>
              <p className="text-sm text-muted-foreground">Timed exam sessions to simulate real test conditions</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <Trophy className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="font-heading font-semibold mb-2">Leaderboard</h3>
              <p className="text-sm text-muted-foreground">Track your performance and compete with other aspirants</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-semibold mb-2">Detailed Review</h3>
              <p className="text-sm text-muted-foreground">Review answers with explanations after each exam</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleStartExam} className="w-full justify-start bg-transparent" variant="outline">
                <BookOpen className="mr-2 h-4 w-4" />
                {user ? "Start New Practice Exam" : "Sign In to Start Exam"}
              </Button>
              <Button onClick={() => setCurrentState("leaderboard")} className="w-full justify-start" variant="outline">
                <Trophy className="mr-2 h-4 w-4" />
                View Leaderboard
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Exam Format</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  40 multiple choice questions
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  30 minutes time limit
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Questions randomized each session
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Instant results and explanations
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by <span className="font-semibold text-primary">CloudSparkDigital</span> • Professional CBT
            Solutions for Educational Excellence
          </p>
        </div>
      </footer>

      {/* Auth Dialog */}
      <AuthDialog open={showAuthDialog} onOpenChange={setShowAuthDialog} onAuthSuccess={handleAuthSuccess} />
    </div>
  )
}
