export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
  examsTaken: number
  bestScore: number
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Local storage keys
const USER_KEY = "unilag_cbt_user"
const USERS_KEY = "unilag_cbt_users"

// Get current user from localStorage
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const userData = localStorage.getItem(USER_KEY)
  if (!userData) return null

  try {
    return JSON.parse(userData)
  } catch {
    return null
  }
}

// Get all users from localStorage
export function getAllUsers(): User[] {
  if (typeof window === "undefined") return []

  const usersData = localStorage.getItem(USERS_KEY)
  if (!usersData) return []

  try {
    return JSON.parse(usersData)
  } catch {
    return []
  }
}

// Save user to localStorage
export function saveUser(user: User): void {
  if (typeof window === "undefined") return

  localStorage.setItem(USER_KEY, JSON.stringify(user))

  // Also save to users list
  const users = getAllUsers()
  const existingIndex = users.findIndex((u) => u.id === user.id)

  if (existingIndex >= 0) {
    users[existingIndex] = user
  } else {
    users.push(user)
  }

  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// Sign up new user
export function signUp(name: string, email: string): { success: boolean; error?: string; user?: User } {
  const users = getAllUsers()

  // Check if email already exists
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: "Email already exists" }
  }

  const newUser: User = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    createdAt: new Date(),
    examsTaken: 0,
    bestScore: 0,
  }

  saveUser(newUser)
  return { success: true, user: newUser }
}

// Sign in existing user
export function signIn(email: string): { success: boolean; error?: string; user?: User } {
  const users = getAllUsers()
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim())

  if (!user) {
    return { success: false, error: "User not found" }
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user))
  return { success: true, user }
}

// Sign out user
export function signOut(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(USER_KEY)
}

// Update user stats after exam
export function updateUserStats(examSession: any): void {
  const user = getCurrentUser()
  if (!user) return

  const { questions, answers, score } = examSession

  const updatedUser: User = {
    ...user,
    examsTaken: user.examsTaken + 1,
    bestScore: Math.max(user.bestScore, score),
  }

  saveUser(updatedUser)
}

// Helper function to calculate score from session
export function calculateScoreFromSession(questions: any[], answers: Record<string, string>): number {
  let correct = 0
  questions.forEach((question) => {
    if (answers[question.id] === question.correctAnswer) {
      correct++
    }
  })
  return Math.round((correct / questions.length) * 100)
}

interface ExamSession {
  questions: any[]
  answers: Record<string, string>
  score: number
}

interface Question {
  id: string
  correctAnswer: string
}

interface Answer {
  id: string
  userAnswer: string
}
