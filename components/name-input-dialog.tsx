"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface NameInputDialogProps {
  open: boolean
  onSubmit: (name: string) => void
  score: number
}

export default function NameInputDialog({ open, onSubmit, score }: NameInputDialogProps) {
  const [name, setName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onSubmit(name.trim())
      setName("")
    }
  }

  const getEncouragementMessage = (score: number) => {
    if (score >= 90) return "Outstanding performance! 🏆"
    if (score >= 80) return "Excellent work! 🌟"
    if (score >= 70) return "Great job! 👏"
    if (score >= 60) return "Good effort! 💪"
    return "Keep practicing! 📚"
  }

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Add to Leaderboard</DialogTitle>
          <DialogDescription className="text-center">
            You scored {score}%! {getEncouragementMessage(score)}
            <br />
            Enter your name to save your score to the leaderboard.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                maxLength={30}
                autoFocus
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button type="submit" disabled={!name.trim()} className="w-full">
              Save to Leaderboard
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
