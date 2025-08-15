"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  MinusCircle,
  BookOpen,
  Calculator,
  FileText,
  Filter,
  RotateCcw,
} from "lucide-react"
import type { ExamSession, Question } from "@/lib/questions"

interface ReviewSystemProps {
  session: ExamSession
  onBack: () => void
}

type FilterType = "all" | "correct" | "incorrect" | "unanswered"

export default function ReviewSystem({ session, onBack }: ReviewSystemProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [filter, setFilter] = useState<FilterType>("all")
  const [selectedSubject, setSelectedSubject] = useState<string>("all")

  // Group questions by subject
  const questionsBySubject = {
    all: session.questions,
    english: session.questions.filter((q) => q.subject === "english"),
    mathematics: session.questions.filter((q) => q.subject === "mathematics"),
    general: session.questions.filter((q) => q.subject === "general"),
  }

  // Filter questions based on current filter
  const getFilteredQuestions = (questions: Question[]) => {
    switch (filter) {
      case "correct":
        return questions.filter((q) => session.answers[q.id] === q.correctAnswer)
      case "incorrect":
        return questions.filter((q) => session.answers[q.id] !== undefined && session.answers[q.id] !== q.correctAnswer)
      case "unanswered":
        return questions.filter((q) => session.answers[q.id] === undefined)
      default:
        return questions
    }
  }

  const currentQuestions = getFilteredQuestions(questionsBySubject[selectedSubject as keyof typeof questionsBySubject])
  const currentQuestion = currentQuestions[currentQuestionIndex]

  // Get question status
  const getQuestionStatus = (question: Question) => {
    const userAnswer = session.answers[question.id]
    if (userAnswer === undefined) return "unanswered"
    return userAnswer === question.correctAnswer ? "correct" : "incorrect"
  }

  // Get status icon and color
  const getStatusDisplay = (status: string) => {
    switch (status) {
      case "correct":
        return { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50", border: "border-green-200" }
      case "incorrect":
        return { icon: XCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200" }
      case "unanswered":
        return { icon: MinusCircle, color: "text-gray-600", bg: "bg-gray-50", border: "border-gray-200" }
      default:
        return { icon: MinusCircle, color: "text-gray-600", bg: "bg-gray-50", border: "border-gray-200" }
    }
  }

  // Get subject icon
  const getSubjectIcon = (subject: string) => {
    switch (subject) {
      case "english":
        return <BookOpen className="h-4 w-4" />
      case "mathematics":
        return <Calculator className="h-4 w-4" />
      case "general":
        return <FileText className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  // Navigation functions
  const goToNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const goToQuestion = (index: number) => {
    setCurrentQuestionIndex(index)
  }

  // Reset filters
  const resetFilters = () => {
    setFilter("all")
    setSelectedSubject("all")
    setCurrentQuestionIndex(0)
  }

  // Get filter counts
  const getFilterCounts = () => {
    const questions = questionsBySubject[selectedSubject as keyof typeof questionsBySubject]
    return {
      all: questions.length,
      correct: questions.filter((q) => session.answers[q.id] === q.correctAnswer).length,
      incorrect: questions.filter(
        (q) => session.answers[q.id] !== undefined && session.answers[q.id] !== q.correctAnswer,
      ).length,
      unanswered: questions.filter((q) => session.answers[q.id] === undefined).length,
    }
  }

  const filterCounts = getFilterCounts()

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="pt-6 text-center">
              <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Questions Found</h3>
              <p className="text-muted-foreground mb-4">No questions match your current filter criteria.</p>
              <Button onClick={resetFilters}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset Filters
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const questionStatus = getQuestionStatus(currentQuestion)
  const statusDisplay = getStatusDisplay(questionStatus)
  const StatusIcon = statusDisplay.icon
  const userAnswer = session.answers[currentQuestion.id]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-heading font-bold text-primary">Review Answers</h1>
                <p className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {currentQuestions.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <StatusIcon className={`h-5 w-5 ${statusDisplay.color}`} />
              <span className={`text-sm font-medium ${statusDisplay.color}`}>
                {questionStatus.charAt(0).toUpperCase() + questionStatus.slice(1)}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Question Card */}
            <Card className={`${statusDisplay.border} border-2`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-heading">
                    Question {session.questions.findIndex((q) => q.id === currentQuestion.id) + 1}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-primary text-primary-foreground">
                      {getSubjectIcon(currentQuestion.subject)}
                      <span className="ml-1 capitalize">{currentQuestion.subject}</span>
                    </Badge>
                    <div
                      className={`px-2 py-1 rounded-full ${statusDisplay.bg} ${statusDisplay.color} text-xs font-semibold`}
                    >
                      <StatusIcon className="h-3 w-3 inline mr-1" />
                      {questionStatus.charAt(0).toUpperCase() + questionStatus.slice(1)}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-base leading-relaxed">{currentQuestion.question}</div>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => {
                    const isCorrectAnswer = index === currentQuestion.correctAnswer
                    const isUserAnswer = userAnswer === index
                    const wasAnswered = userAnswer !== undefined

                    let optionStyle = "border-border hover:bg-muted/50"
                    let labelStyle = "border-muted-foreground"
                    let textStyle = ""

                    if (isCorrectAnswer) {
                      optionStyle = "border-green-500 bg-green-50"
                      labelStyle = "border-green-500 bg-green-500 text-white"
                      textStyle = "text-green-700"
                    } else if (isUserAnswer && wasAnswered) {
                      optionStyle = "border-red-500 bg-red-50"
                      labelStyle = "border-red-500 bg-red-500 text-white"
                      textStyle = "text-red-700"
                    }

                    return (
                      <div key={index} className={`p-4 rounded-lg border transition-all ${optionStyle}`}>
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-semibold ${labelStyle}`}
                          >
                            {String.fromCharCode(65 + index)}
                          </div>
                          <div className={`flex-1 ${textStyle}`}>
                            {option}
                            {isCorrectAnswer && (
                              <Badge variant="outline" className="ml-2 text-green-600 border-green-600">
                                Correct Answer
                              </Badge>
                            )}
                            {isUserAnswer && wasAnswered && !isCorrectAnswer && (
                              <Badge variant="outline" className="ml-2 text-red-600 border-red-600">
                                Your Answer
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Explanation */}
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base text-blue-800">Explanation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-blue-700">{currentQuestion.explanation}</p>
                  </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-4">
                  <Button variant="outline" onClick={goToPreviousQuestion} disabled={currentQuestionIndex === 0}>
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>

                  <Button onClick={goToNextQuestion} disabled={currentQuestionIndex === currentQuestions.length - 1}>
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-heading">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Subject Filter */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-2 block">Subject</label>
                  <Tabs value={selectedSubject} onValueChange={setSelectedSubject}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="all" className="text-xs">
                        All
                      </TabsTrigger>
                      <TabsTrigger value="english" className="text-xs">
                        Eng
                      </TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-2 mt-1">
                      <TabsTrigger value="mathematics" className="text-xs">
                        Math
                      </TabsTrigger>
                      <TabsTrigger value="general" className="text-xs">
                        Gen
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {/* Status Filter */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-2 block">Status</label>
                  <div className="space-y-1">
                    {[
                      { key: "all", label: "All", count: filterCounts.all },
                      { key: "correct", label: "Correct", count: filterCounts.correct },
                      { key: "incorrect", label: "Incorrect", count: filterCounts.incorrect },
                      { key: "unanswered", label: "Unanswered", count: filterCounts.unanswered },
                    ].map(({ key, label, count }) => (
                      <Button
                        key={key}
                        variant={filter === key ? "default" : "ghost"}
                        size="sm"
                        onClick={() => {
                          setFilter(key as FilterType)
                          setCurrentQuestionIndex(0)
                        }}
                        className="w-full justify-between text-xs"
                      >
                        <span>{label}</span>
                        <Badge variant="outline" className="text-xs">
                          {count}
                        </Badge>
                      </Button>
                    ))}
                  </div>
                </div>

                <Button onClick={resetFilters} variant="outline" size="sm" className="w-full bg-transparent">
                  <RotateCcw className="h-3 w-3 mr-1" />
                  Reset
                </Button>
              </CardContent>
            </Card>

            {/* Question Navigator */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-heading">Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-1">
                  {currentQuestions.map((question, index) => {
                    const status = getQuestionStatus(question)
                    const statusDisplay = getStatusDisplay(status)
                    const originalIndex = session.questions.findIndex((q) => q.id === question.id) + 1

                    return (
                      <button
                        key={question.id}
                        onClick={() => goToQuestion(index)}
                        className={`w-8 h-8 rounded text-xs font-semibold transition-all ${
                          index === currentQuestionIndex
                            ? "bg-primary text-primary-foreground"
                            : `${statusDisplay.bg} ${statusDisplay.color} hover:opacity-80`
                        }`}
                        title={`Question ${originalIndex} - ${status}`}
                      >
                        {originalIndex}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-50 border border-green-200 rounded"></div>
                    <span>Correct</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-50 border border-red-200 rounded"></div>
                    <span>Incorrect</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-50 border border-gray-200 rounded"></div>
                    <span>Unanswered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary rounded"></div>
                    <span>Current</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
