"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Clock, Target, TrendingUp, BookOpen, Calculator, FileText } from "lucide-react"
import NameInputDialog from "@/components/name-input-dialog"
import { getCurrentUser, updateUserStats } from "@/lib/auth"
import type { ExamSession, Question } from "@/lib/questions"

interface ResultsDisplayProps {
  session: ExamSession
  onReview: () => void
  onLeaderboard: () => void
  onRetakeExam: () => void
}

export default function ResultsDisplay({ session, onReview, onLeaderboard, onRetakeExam }: ResultsDisplayProps) {
  const [currentUser, setCurrentUser] = useState(getCurrentUser())
  const [showNameDialog, setShowNameDialog] = useState(false)

  useEffect(() => {
    const user = getCurrentUser()
    setCurrentUser(user)

    if (user) {
      // Update user stats automatically for authenticated users
      updateUserStats(session)
      // Automatically add to leaderboard with user's name
      handleNameSubmit(user.name)
    } else {
      // Show name dialog only for non-authenticated users
      setShowNameDialog(true)
    }
  }, [])

  // Calculate subject-wise performance
  const getSubjectPerformance = () => {
    const subjects = {
      english: { correct: 0, total: 0, questions: [] as Question[] },
      mathematics: { correct: 0, total: 0, questions: [] as Question[] },
      general: { correct: 0, total: 0, questions: [] as Question[] },
    }

    session.questions.forEach((question) => {
      const subject = question.subject
      subjects[subject].total++
      subjects[subject].questions.push(question)

      if (session.answers[question.id] === question.correctAnswer) {
        subjects[subject].correct++
      }
    })

    return subjects
  }

  const subjectPerformance = getSubjectPerformance()
  const totalCorrect = Object.values(subjectPerformance).reduce((sum, subject) => sum + subject.correct, 0)
  const totalQuestions = session.questions.length
  const accuracy = Math.round((totalCorrect / totalQuestions) * 100)

  // Performance grade
  const getGrade = (score: number) => {
    if (score >= 80) return { grade: "A", color: "text-green-600", bg: "bg-green-50" }
    if (score >= 70) return { grade: "B", color: "text-blue-600", bg: "bg-blue-50" }
    if (score >= 60) return { grade: "C", color: "text-yellow-600", bg: "bg-yellow-50" }
    if (score >= 50) return { grade: "D", color: "text-orange-600", bg: "bg-orange-50" }
    return { grade: "F", color: "text-red-600", bg: "bg-red-50" }
  }

  const gradeInfo = getGrade(accuracy)

  // Performance insights
  const getInsights = () => {
    const insights = []

    if (accuracy >= 80) {
      insights.push("Excellent performance! You're well prepared for the PUTME.")
    } else if (accuracy >= 70) {
      insights.push("Good performance! A little more practice will get you to excellence.")
    } else if (accuracy >= 60) {
      insights.push("Fair performance. Focus on your weak areas for improvement.")
    } else {
      insights.push("More practice needed. Don't give up - consistent practice leads to success!")
    }

    // Subject-specific insights
    Object.entries(subjectPerformance).forEach(([subject, data]) => {
      const subjectScore = Math.round((data.correct / data.total) * 100)
      if (subjectScore < 60) {
        insights.push(
          `Focus more on ${subject.charAt(0).toUpperCase() + subject.slice(1)} - you scored ${subjectScore}%.`,
        )
      } else if (subjectScore >= 80) {
        insights.push(`Great job in ${subject.charAt(0).toUpperCase() + subject.slice(1)}! Keep it up.`)
      }
    })

    return insights
  }

  const insights = getInsights()

  const getSubjectIcon = (subject: string) => {
    switch (subject) {
      case "english":
        return <BookOpen className="h-5 w-5" />
      case "mathematics":
        return <Calculator className="h-5 w-5" />
      case "general":
        return <FileText className="h-5 w-5" />
      default:
        return <Target className="h-5 w-5" />
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const handleNameSubmit = (name: string) => {
    const updatedSession = {
      ...session,
      playerName: name,
      score: accuracy,
    }

    // Update localStorage
    const existingSessions = JSON.parse(localStorage.getItem("examSessions") || "[]")
    const sessionIndex = existingSessions.findIndex((s: any) => s.id === session.id)
    if (sessionIndex !== -1) {
      existingSessions[sessionIndex] = updatedSession
    } else {
      existingSessions.push(updatedSession)
    }
    localStorage.setItem("examSessions", JSON.stringify(existingSessions))

    setShowNameDialog(false)
  }

  return (
    <>
      {showNameDialog && !currentUser && (
        <NameInputDialog open={showNameDialog} onSubmit={handleNameSubmit} score={accuracy} />
      )}

      <div className="min-h-screen bg-background p-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <Card className="text-center">
            <CardHeader>
              <div className="flex items-center justify-center mb-4">
                <div className={`w-20 h-20 rounded-full ${gradeInfo.bg} flex items-center justify-center`}>
                  <span className={`text-3xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</span>
                </div>
              </div>
              <CardTitle className="text-3xl font-heading text-primary">Exam Completed!</CardTitle>
              <p className="text-muted-foreground text-lg">
                {currentUser ? `Great job, ${currentUser.name}!` : "Here's your detailed performance report"}
              </p>
            </CardHeader>
          </Card>

          {/* Main Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary">{accuracy}%</div>
                <div className="text-sm text-muted-foreground">Overall Score</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Target className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold text-secondary">
                  {totalCorrect}/{totalQuestions}
                </div>
                <div className="text-sm text-muted-foreground">Correct Answers</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-accent">{formatTime(session.timeSpent)}</div>
                <div className="text-sm text-muted-foreground">Time Spent</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary">
                  {Math.round((session.timeSpent / totalQuestions / 60) * 10) / 10}m
                </div>
                <div className="text-sm text-muted-foreground">Avg. per Question</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Subject Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Subject Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(subjectPerformance).map(([subject, data]) => {
                  const subjectScore = Math.round((data.correct / data.total) * 100)
                  return (
                    <div key={subject} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {getSubjectIcon(subject)}
                          <span className="font-medium capitalize">{subject}</span>
                          <Badge variant="outline">
                            {data.correct}/{data.total}
                          </Badge>
                        </div>
                        <span className="font-semibold">{subjectScore}%</span>
                      </div>
                      <Progress value={subjectScore} className="h-2" />
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Performance Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{insight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Question Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(subjectPerformance).map(([subject, data]) => (
                  <div key={subject} className="space-y-3">
                    <div className="flex items-center gap-2">
                      {getSubjectIcon(subject)}
                      <h3 className="font-semibold capitalize">{subject}</h3>
                    </div>
                    <div className="space-y-2">
                      {data.questions.map((question, index) => {
                        const isCorrect = session.answers[question.id] === question.correctAnswer
                        const wasAnswered = session.answers[question.id] !== undefined

                        return (
                          <div key={question.id} className="flex items-center gap-2 text-sm">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                                isCorrect
                                  ? "bg-green-100 text-green-700"
                                  : wasAnswered
                                    ? "bg-red-100 text-red-700"
                                    : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {index + 1}
                            </div>
                            <span
                              className={isCorrect ? "text-green-700" : wasAnswered ? "text-red-700" : "text-gray-500"}
                            >
                              {isCorrect ? "Correct" : wasAnswered ? "Incorrect" : "Not Answered"}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={onReview} variant="outline" size="lg">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Review Answers
                </Button>
                <Button onClick={onLeaderboard} variant="outline" size="lg">
                  <Trophy className="mr-2 h-4 w-4" />
                  View Leaderboard
                </Button>
                <Button onClick={onRetakeExam} size="lg">
                  <Target className="mr-2 h-4 w-4" />
                  Take Another Exam
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
