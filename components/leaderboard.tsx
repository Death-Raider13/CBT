"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Clock, Target, ChevronLeft, Crown } from "lucide-react"
import { getCurrentUser } from "@/lib/auth"
import type { LeaderboardEntry } from "@/lib/questions"

interface LeaderboardProps {
  onBack: () => void
}

export default function Leaderboard({ onBack }: LeaderboardProps) {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([])
  const [filter, setFilter] = useState<"all" | "today" | "week">("all")
  const [currentUser, setCurrentUser] = useState(getCurrentUser())

  useEffect(() => {
    loadLeaderboardData()
  }, [])

  const loadLeaderboardData = () => {
    const sessions = JSON.parse(localStorage.getItem("examSessions") || "[]")
    const entries: LeaderboardEntry[] = sessions
      .filter((session: any) => session.playerName && session.score !== undefined)
      .map((session: any) => ({
        id: session.id,
        name: session.playerName,
        score: session.score,
        timeSpent: session.timeSpent,
        completedAt: new Date(session.endTime),
      }))
      .sort((a: LeaderboardEntry, b: LeaderboardEntry) => {
        // Sort by score first (descending), then by time (ascending for same scores)
        if (b.score !== a.score) {
          return b.score - a.score
        }
        return a.timeSpent - b.timeSpent
      })

    setLeaderboardData(entries)
  }

  const getFilteredData = () => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    switch (filter) {
      case "today":
        return leaderboardData.filter((entry) => entry.completedAt >= today)
      case "week":
        return leaderboardData.filter((entry) => entry.completedAt >= weekAgo)
      default:
        return leaderboardData
    }
  }

  const filteredData = getFilteredData()

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return (
          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground">
            {rank}
          </div>
        )
    }
  }

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return <Badge className="bg-yellow-500 text-white">1st Place</Badge>
      case 2:
        return <Badge className="bg-gray-400 text-white">2nd Place</Badge>
      case 3:
        return <Badge className="bg-amber-600 text-white">3rd Place</Badge>
      default:
        return <Badge variant="outline">#{rank}</Badge>
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 70) return "text-blue-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const isCurrentUserEntry = (entryName: string) => {
    return currentUser && entryName === currentUser.name
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack}>
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-heading font-bold text-primary">Leaderboard</h1>
                <p className="text-muted-foreground">Top performers in UNILAG PUTME practice</p>
              </div>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>Powered by</div>
              <div className="font-semibold text-primary">CloudSparkDigital</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} size="sm">
            All Time
          </Button>
          <Button variant={filter === "week" ? "default" : "outline"} onClick={() => setFilter("week")} size="sm">
            This Week
          </Button>
          <Button variant={filter === "today" ? "default" : "outline"} onClick={() => setFilter("today")} size="sm">
            Today
          </Button>
        </div>

        {filteredData.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Results Yet</h3>
              <p className="text-muted-foreground mb-4">Be the first to complete an exam and claim the top spot!</p>
              <Button onClick={onBack}>Take Practice Exam</Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Top 3 Podium */}
            {filteredData.length >= 3 && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-center font-heading">Top Performers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center items-end gap-4 mb-6">
                    {/* 2nd Place */}
                    <div className="text-center">
                      <div className="w-20 h-16 bg-gray-100 rounded-t-lg flex items-end justify-center pb-2">
                        <Medal className="h-8 w-8 text-gray-400" />
                      </div>
                      <div
                        className={`bg-gray-400 text-white px-3 py-2 rounded-b-lg ${
                          isCurrentUserEntry(filteredData[1].name) ? "ring-2 ring-primary" : ""
                        }`}
                      >
                        <div className="font-semibold text-sm">{filteredData[1].name}</div>
                        <div className="text-xs">{filteredData[1].score}%</div>
                      </div>
                    </div>

                    {/* 1st Place */}
                    <div className="text-center">
                      <div className="w-24 h-20 bg-yellow-100 rounded-t-lg flex items-end justify-center pb-2">
                        <Crown className="h-10 w-10 text-yellow-500" />
                      </div>
                      <div
                        className={`bg-yellow-500 text-white px-4 py-2 rounded-b-lg ${
                          isCurrentUserEntry(filteredData[0].name) ? "ring-2 ring-primary" : ""
                        }`}
                      >
                        <div className="font-bold">{filteredData[0].name}</div>
                        <div className="text-sm">{filteredData[0].score}%</div>
                      </div>
                    </div>

                    {/* 3rd Place */}
                    <div className="text-center">
                      <div className="w-20 h-12 bg-amber-100 rounded-t-lg flex items-end justify-center pb-2">
                        <Award className="h-6 w-6 text-amber-600" />
                      </div>
                      <div
                        className={`bg-amber-600 text-white px-3 py-2 rounded-b-lg ${
                          isCurrentUserEntry(filteredData[2].name) ? "ring-2 ring-primary" : ""
                        }`}
                      >
                        <div className="font-semibold text-sm">{filteredData[2].name}</div>
                        <div className="text-xs">{filteredData[2].score}%</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Full Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Complete Rankings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredData.map((entry, index) => {
                    const rank = index + 1
                    const isCurrentUser = isCurrentUserEntry(entry.name)
                    return (
                      <div
                        key={entry.id}
                        className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
                          isCurrentUser
                            ? "bg-primary/10 border-primary/30 ring-1 ring-primary/20"
                            : rank <= 3
                              ? "bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20"
                              : "bg-card hover:bg-muted/50"
                        }`}
                      >
                        {/* Rank */}
                        <div className="flex items-center justify-center w-12">{getRankIcon(rank)}</div>

                        {/* Player Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`font-semibold text-lg ${isCurrentUser ? "text-primary" : ""}`}>
                              {entry.name}
                              {isCurrentUser && <span className="text-sm text-primary ml-1">(You)</span>}
                            </span>
                            {rank <= 3 && getRankBadge(rank)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Completed on {formatDate(entry.completedAt)}
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="text-right space-y-1">
                          <div className={`text-2xl font-bold ${getScoreColor(entry.score)}`}>{entry.score}%</div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTime(entry.timeSpent)}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-primary">
                    {filteredData.length > 0 ? filteredData[0].score : 0}%
                  </div>
                  <div className="text-sm text-muted-foreground">Highest Score</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <Target className="h-8 w-8 text-secondary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-secondary">
                    {filteredData.length > 0
                      ? Math.round(filteredData.reduce((sum, entry) => sum + entry.score, 0) / filteredData.length)
                      : 0}
                    %
                  </div>
                  <div className="text-sm text-muted-foreground">Average Score</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-accent">{filteredData.length}</div>
                  <div className="text-sm text-muted-foreground">Total Attempts</div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
