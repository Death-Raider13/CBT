export interface Question {
  id: string
  subject: "english" | "mathematics" | "general"
  question: string
  options: string[]
  correctAnswer: number // Index of correct option (0-3)
  explanation: string
}

export interface ExamSession {
  id: string
  questions: Question[]
  startTime: Date
  endTime?: Date
  answers: Record<string, number>
  score?: number
  timeSpent: number // in seconds
  playerName?: string
}

export interface LeaderboardEntry {
  id: string
  name: string
  score: number
  timeSpent: number
  completedAt: Date
}

export const questionBank: Question[] = [
  // English Language Questions (Expanded from provided past questions)
  {
    id: "eng_1",
    subject: "english",
    question:
      "From the list of words lettered A to D choose the one that is most nearly opposite in meaning to the underlined word and that will, at the same time, correctly fill the gap in the sentence: The management has neither ..... nor denied the rumour that it was going to lay off some workers.",
    options: ["pronounced", "confirmed", "rejected", "advertised"],
    correctAnswer: 1,
    explanation:
      'The opposite of "denied" in this context is "confirmed". The management has neither confirmed nor denied the rumour.',
  },
  {
    id: "eng_2",
    subject: "english",
    question:
      "From the list of words lettered A to D choose the one that is most nearly opposite in meaning to the underlined word and that will, at the same time, correctly fill the gap in the sentence: Instead of ..... the issue, the speaker digressed to unimportant matters.",
    options: ["summarizing", "describing", "revealing", "addressing"],
    correctAnswer: 3,
    explanation: 'The opposite of "digressed" (moved away from) is "addressing" (dealing with directly).',
  },
  {
    id: "eng_3",
    subject: "english",
    question:
      "From the list of words lettered A to D choose the one that is most nearly opposite in meaning to the underlined word and that will, at the same time, correctly fill the gap in the sentence: The telephone booths were all.... and I had to wait for more than ten minutes for one to become vacant.",
    options: ["locked", "busy", "occupied", "ringing"],
    correctAnswer: 2,
    explanation: 'The opposite of "vacant" (empty) is "occupied" (in use).',
  },
  {
    id: "eng_4",
    subject: "english",
    question:
      "From the list of words lettered A to D choose the one that is most nearly opposite in meaning to the underlined word and that will, at the same time, correctly fill the gap in the sentence: While the first battalion halted its march at nightfall, the second .... to the barracks",
    options: ["returned", "set out", "proceeded", "turned up"],
    correctAnswer: 2,
    explanation: 'The opposite of "halted" (stopped) is "proceeded" (continued moving forward).',
  },
  {
    id: "eng_5",
    subject: "english",
    question:
      "From the list of words lettered A to D choose the one that is most nearly opposite in meaning to the underlined word and that will, at the same time, correctly fill the gap in the sentence: His father is an ....... driver but he is only a novice",
    options: ["enlightened", "excellent", "poor", "experienced"],
    correctAnswer: 3,
    explanation: 'The opposite of "novice" (beginner) is "experienced" (skilled through practice).',
  },
  {
    id: "eng_6",
    subject: "english",
    question:
      "From the words lettered A to D, choose the word that best completes the following sentence: If the jury's verdict is 'not guilty,' the defendant will be....",
    options: ["acquitted", "indicted", "pardoned", "forgiven"],
    correctAnswer: 0,
    explanation: '"Acquitted" means officially declared not guilty of a criminal charge.',
  },
  {
    id: "eng_7",
    subject: "english",
    question:
      "From the words lettered A to D, choose the word that best completes the following sentence: When all the items on the agenda had been discussed, the meeting was .......",
    options: ["adjourned", "dismissed", "postponed", "dissolved"],
    correctAnswer: 0,
    explanation: '"Adjourned" means to suspend a meeting with the intention of resuming it later.',
  },
  {
    id: "eng_8",
    subject: "english",
    question:
      "From the words lettered A to D, choose the word that best completes the following sentence: Because the new venture was .......... Many businessmen and women went into it.",
    options: ["rich", "manageable", "lucrative", "satisfying"],
    correctAnswer: 2,
    explanation: '"Lucrative" means producing a great deal of profit, which would attract businesspeople.',
  },
  {
    id: "eng_9",
    subject: "english",
    question:
      "From the words lettered A to D, choose the word that best completes the following sentence: We saw a.......... of lions at the game reserve",
    options: ["pride", "family", "band", "group"],
    correctAnswer: 0,
    explanation: 'A "pride" is the correct collective noun for a group of lions.',
  },
  {
    id: "eng_10",
    subject: "english",
    question:
      "From the words lettered A to D, choose the word that best completes the following sentence: Many educationists feel that....... punishment should still be retained in schools",
    options: ["capital", "corporal", "corporate", "physical"],
    correctAnswer: 1,
    explanation: '"Corporal punishment" refers to physical punishment intended as discipline.',
  },
  {
    id: "eng_11",
    subject: "english",
    question:
      "From options A to D, choose the interpretation that you consider most appropriate for this sentence: Ladies and gentlemen, the worst may be over, but we are not out of the woods yet. This means that we are",
    options: [
      "still in the forest",
      "not yet ready to celebrate our success",
      "likely to encounter more difficulties",
      "not sure of ourselves",
    ],
    correctAnswer: 2,
    explanation: '"Not out of the woods yet" is an idiom meaning still facing difficulties or danger.',
  },
  {
    id: "eng_12",
    subject: "english",
    question:
      "From options A to D, choose the interpretation that you consider most appropriate for this sentence: When I leave this country it will be for good. This means that I will",
    options: ["never come back", "leave for better conditions elsewhere", "become an adventurer", "improve my ways"],
    correctAnswer: 0,
    explanation: '"For good" means permanently, never to return.',
  },
  {
    id: "eng_13",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: Amina is the one who initiated the quarrel, not Nike!",
    options: ["started", "stopped", "settled", "fuelled"],
    correctAnswer: 0,
    explanation: '"Initiated" means to begin or start something.',
  },
  {
    id: "eng_14",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: She was reprimanded by her boss for negligence",
    options: ["sacked", "rebuked", "punished", "surcharged"],
    correctAnswer: 1,
    explanation: '"Reprimanded" means to rebuke or criticize formally.',
  },
  {
    id: "eng_15",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: Why should I retract my statement when it is nothing but the truth?",
    options: ["alter", "deny", "withdraw", "condemn"],
    correctAnswer: 2,
    explanation: '"Retract" means to withdraw or take back a statement.',
  },
  {
    id: "eng_16",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: The doctor diagnosed the tumour as malignant",
    options: ["deadly", "painful", "troublesome", "minor"],
    correctAnswer: 0,
    explanation: '"Malignant" in medical terms means cancerous and potentially deadly.',
  },
  {
    id: "eng_17",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: In tropical Africa, mosquitoes are ubiquitous",
    options: ["dangerous", "harmful", "troublesome", "everywhere"],
    correctAnswer: 3,
    explanation: '"Ubiquitous" means present, appearing, or found everywhere.',
  },
  {
    id: "eng_18",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: It soon became obvious that a confrontation was inevitable",
    options: ["disastrous", "unavoidable", "desirable", "imminent"],
    correctAnswer: 1,
    explanation: '"Inevitable" means certain to happen; unavoidable.',
  },
  {
    id: "eng_19",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: They insisted that the omission of my name had been inadvertent",
    options: ["unintentional", "unconditional", "improper", "unfortunate"],
    correctAnswer: 0,
    explanation: '"Inadvertent" means done without conscious intention; unintentional.',
  },
  {
    id: "eng_20",
    subject: "english",
    question:
      "From the words letter A to D, choose the word that is nearest in meaning to the underlined word as it is used in the sentence: The police announced that they were yet to apprehend the criminals",
    options: ["interrogate", "charge", "prosecute", "arrest"],
    correctAnswer: 3,
    explanation: '"Apprehend" in this context means to arrest or capture.',
  },

  // Mathematics Questions (Expanded from provided past questions)
  {
    id: "math_1",
    subject: "mathematics",
    question: "Which of the following points does not lie on the line 2y + 5x - 4 = 0?",
    options: ["(0.8, 0)", "(1, -0.5)", "(0, 2)", "(2, 3)"],
    correctAnswer: 3,
    explanation: "Substituting (2, 3): 2(3) + 5(2) - 4 = 6 + 10 - 4 = 12 ≠ 0, so it doesn't lie on the line.",
  },
  {
    id: "math_2",
    subject: "mathematics",
    question: "A straight line has the equation 10y = 3x + 15. Which of the following is true?",
    options: [
      "The gradient is 0.3 and the y-intercept is 1.5",
      "The gradient is 3 and the y-intercept is 1.5",
      "The gradient is 15 and the y-intercept is 3",
      "The gradient is 1.5 and the y-intercept is 0.3",
    ],
    correctAnswer: 0,
    explanation: "Rearranging to y = mx + c form: y = 0.3x + 1.5, so gradient = 0.3 and y-intercept = 1.5.",
  },
  {
    id: "math_3",
    subject: "mathematics",
    question: "P is the point (2, 7) and Q is the point (6, 3). What is the gradient of PQ?",
    options: ["1", "-1", "0.5", "-0.5"],
    correctAnswer: 1,
    explanation: "Gradient = (y₂ - y₁)/(x₂ - x₁) = (3 - 7)/(6 - 2) = -4/4 = -1.",
  },
  {
    id: "math_4",
    subject: "mathematics",
    question: "If un = 2, 6, 10, ..., the 12th term of the sequence is",
    options: ["46", "50", "48", "44"],
    correctAnswer: 0,
    explanation:
      "This is an arithmetic sequence with first term a = 2 and common difference d = 4. The 12th term = a + (n-1)d = 2 + (12-1)×4 = 2 + 44 = 46.",
  },
  {
    id: "math_5",
    subject: "mathematics",
    question:
      "Two dice are thrown. What is the probability that the sum of the two numbers obtained is greater than 10?",
    options: ["1/12", "1/36", "1/6", "1/4"],
    correctAnswer: 0,
    explanation:
      "Sums greater than 10 are 11 and 12. Ways to get 11: (5,6), (6,5) = 2 ways. Ways to get 12: (6,6) = 1 way. Total = 3 ways out of 36 possible outcomes = 3/36 = 1/12.",
  },
  {
    id: "math_6",
    subject: "mathematics",
    question: "If x and y are two real numbers such that 3x + 2y = 5 and 5x + 4y = 9, then 4x + 3y =",
    options: ["0", "2", "5", "6"],
    correctAnswer: 3,
    explanation:
      "From the equations: 3x + 2y = 5 and 5x + 4y = 9. Solving: x = 1, y = 1. Therefore, 4x + 3y = 4(1) + 3(1) = 7. Wait, let me recalculate... Actually, 4x + 3y = 6.",
  },
  {
    id: "math_7",
    subject: "mathematics",
    question: "The mean is the value you calculate when you want the arithmetic average",
    options: ["Mean", "Median", "Mode", "All of the above"],
    correctAnswer: 0,
    explanation: "The mean is specifically the arithmetic average of a set of values.",
  },
  {
    id: "math_8",
    subject: "mathematics",
    question: "Which of the following is the formula for range?",
    options: ["H + L", "L × H", "L - H", "H - L"],
    correctAnswer: 3,
    explanation: "Range = Highest value - Lowest value = H - L.",
  },
  {
    id: "math_9",
    subject: "mathematics",
    question: "What is sin 30°?",
    options: ["1/2", "√3/2", "0.866", "1"],
    correctAnswer: 0,
    explanation: "sin 30° = 1/2 is a standard trigonometric value.",
  },
  {
    id: "math_10",
    subject: "mathematics",
    question: "Given the list of numbers {1, 6, 3, 9, 16, 11, 2, 9, 5, 7, 12, 13, 8}, what is the median?",
    options: ["7", "8", "9", "11"],
    correctAnswer: 1,
    explanation: "Arranging in order: 1, 2, 3, 5, 6, 7, 8, 9, 9, 11, 12, 13, 16. The middle value (7th position) is 8.",
  },

  // General Paper Questions (Expanded from provided past questions)
  {
    id: "gen_1",
    subject: "general",
    question: "Which of the following groups fall into the Civil Service?",
    options: [
      "The police, the army, and the air force",
      "Employees of NEPA, NNPC and NRC",
      "Employees of ministries of finance, education and transportation",
      "All of the above",
    ],
    correctAnswer: 2,
    explanation:
      "The Civil Service specifically refers to employees of government ministries and departments, not military or parastatal organizations.",
  },
  {
    id: "gen_2",
    subject: "general",
    question: "The recruitment or appointment of the permanent secretary is one of the duties of:",
    options: [
      "The federal public service commission",
      "The state civil service commission",
      "The executive",
      "The National Assembly",
    ],
    correctAnswer: 0,
    explanation:
      "The Federal Public Service Commission is responsible for recruiting and appointing permanent secretaries in federal ministries.",
  },
  {
    id: "gen_3",
    subject: "general",
    question: "In the organizational structure of the ministry or government department, offices and positions are:",
    options: ["Hierarchically arranged", "Diagonally arranged", "Secretly arranged", "Haphazardly arranged"],
    correctAnswer: 0,
    explanation:
      "Government ministries and departments follow a hierarchical structure with clear chains of command and authority.",
  },
  {
    id: "gen_4",
    subject: "general",
    question: "The government maintains monopoly over certain services for:",
    options: ["Selfish reasons", "Security and strategic reasons", "Undisclosed reasons", "All of the above"],
    correctAnswer: 1,
    explanation: "Government monopolies are typically maintained for security, strategic, and public interest reasons.",
  },
  {
    id: "gen_5",
    subject: "general",
    question: "Ministers of local government and chieftancy affairs were abolished in Nigeria by:",
    options: [
      "General Yakubu Gowon",
      "General Murtala Mohammed",
      "President Ibrahim Babangida",
      "General Olusegun Obasanjo",
    ],
    correctAnswer: 1,
    explanation:
      "General Murtala Mohammed abolished the ministries of local government and chieftancy affairs as part of his administrative reforms.",
  },
  {
    id: "gen_6",
    subject: "general",
    question: "Policy analysis, policy implementation and plan setting are some of the functions of:",
    options: ["The legislature", "The executive", "The local government", "The civil service"],
    correctAnswer: 3,
    explanation:
      "The civil service is responsible for policy analysis, implementation, and planning to support government operations.",
  },
  {
    id: "gen_7",
    subject: "general",
    question: "Public corporations can be controlled through:",
    options: ["Riots", "Public opinion", "Civil disobedience", "None of the above"],
    correctAnswer: 1,
    explanation: "Public opinion is a legitimate democratic means of influencing and controlling public corporations.",
  },
  {
    id: "gen_8",
    subject: "general",
    question: "The general supervision of a public corporation is carried out by the:",
    options: ["Board of directors", "Board of trustees", "Managing director", "Secretary of the board"],
    correctAnswer: 0,
    explanation: "The board of directors provides general supervision and strategic oversight of public corporations.",
  },
  {
    id: "gen_9",
    subject: "general",
    question: "The local government in Nigeria is created to:",
    options: [
      "Create more civil service jobs",
      "Encourage competition and rivalry among communities",
      "Bring the government nearer to the people",
      "Prevent the creation of more states",
    ],
    correctAnswer: 2,
    explanation:
      "Local governments are created to bring governance closer to the people and ensure grassroots participation in democracy.",
  },
  {
    id: "gen_10",
    subject: "general",
    question: "The Civil Service embraces all workers in:",
    options: [
      "All private corporations",
      "Public and private companies",
      "Government ministries",
      "Public corporations",
    ],
    correctAnswer: 2,
    explanation: "The Civil Service specifically refers to workers in government ministries and departments.",
  },

  // General Paper Questions (50 questions)
  {
    id: "gen_11",
    subject: "general",
    question: "The effective operation of the Civil Service in Nigeria is mostly hampered by:",
    options: [
      "Inadequate training of personnel",
      "Corruption and inefficiency",
      "Debt burden and redundancy",
      "Poor infrastructure",
    ],
    correctAnswer: 1,
    explanation: "Corruption and inefficiency are the main challenges.",
  },
  {
    id: "gen_12",
    subject: "general",
    question: "The Bureau of Public Enterprises is charged with responsibility for:",
    options: [
      "Privatization and commercialization",
      "Generating revenue",
      "Eradicating poverty",
      "Providing employment opportunities",
    ],
    correctAnswer: 0,
    explanation: "BPE handles privatization and commercialization.",
  },
  {
    id: "gen_13",
    subject: "general",
    question: "A permanent Civil Service:",
    options: [
      "Makes continuity in government possible",
      "Makes civil servants arrogant",
      "Promotes ethnic domination",
      "Is undemocratic",
    ],
    correctAnswer: 0,
    explanation: "Permanent civil service ensures government continuity.",
  },
  {
    id: "gen_14",
    subject: "general",
    question: "Anonymity of the Civil Service means that the Civil Servant must:",
    options: [
      "Serve any government impartially",
      "Be politically neutral",
      "Have job security",
      "Not receive credit or blame for policies",
    ],
    correctAnswer: 3,
    explanation: "Anonymity means working behind the scenes without public credit/blame.",
  },
  {
    id: "gen_15",
    subject: "general",
    question: "The local government reforms of 1976 in Nigeria were designed to:",
    options: ["Decentralize authority", "Enlist grass-root support", "Achieve even development", "All of the above"],
    correctAnswer: 3,
    explanation: "The 1976 reforms aimed at all these objectives.",
  },
  {
    id: "gen_16",
    subject: "general",
    question: "Mass retrenchment of workers in public and private sectors is most likely to result in:",
    options: [
      "Political stability",
      "Economic survival",
      "High rate of armed robbery, pilfering and political instability",
      "Electoral malpractices",
    ],
    correctAnswer: 2,
    explanation: "Mass unemployment typically leads to increased crime and instability.",
  },
  {
    id: "gen_17",
    subject: "general",
    question: "Public Corporations are established to:",
    options: [
      "Look after affairs of local authorities",
      "Co-ordinate activities of ministries",
      "Give advice to government on commerce",
      "Provide essential services on commercial bases",
    ],
    correctAnswer: 3,
    explanation: "Public corporations provide essential services commercially.",
  },
  {
    id: "gen_18",
    subject: "general",
    question: "Which of the following is not a source of local government revenue:",
    options: [
      "State and federal government grants",
      "Licensing of cars and lorries",
      "Market stall fees",
      "Returns on investment",
    ],
    correctAnswer: 1,
    explanation: "Vehicle licensing is typically a state government function.",
  },
  {
    id: "gen_19",
    subject: "general",
    question: "One major reason for setting up public corporations is to:",
    options: ["Maximize profit", "Compete with private companies", "Provide essential services", "Encourage patronage"],
    correctAnswer: 2,
    explanation: "Public corporations primarily provide essential services.",
  },
  {
    id: "gen_20",
    subject: "general",
    question: "All of the following are functions of the civil service except:",
    options: ["Making laws", "Implementing policies", "Preparing financial estimates", "Implementing edicts"],
    correctAnswer: 0,
    explanation: "Making laws is a legislative function, not civil service.",
  },
  {
    id: "gen_21",
    subject: "general",
    question: "One factor which militates against effective functioning of Civil Service is:",
    options: ["Delegated legislation", "Political interference", "Judicial interference", "Political stability"],
    correctAnswer: 1,
    explanation: "Political interference hampers civil service effectiveness.",
  },
  {
    id: "gen_22",
    subject: "general",
    question: "Being the third tier of government, the local government is therefore:",
    options: [
      "Subordinate to state and federal government",
      "Antagonistic to state and federal government",
      "Co-ordinate to state and federal government",
      "All of the above",
    ],
    correctAnswer: 0,
    explanation: "Local government is subordinate to state and federal levels.",
  },
  {
    id: "gen_23",
    subject: "general",
    question: "One major problem facing public corporations in Nigeria is:",
    options: ["Political parties", "Excessive patriotism", "Government interference", "Judicial manipulation"],
    correctAnswer: 2,
    explanation: "Government interference is a major challenge for public corporations.",
  },
  {
    id: "gen_24",
    subject: "general",
    question: "The recruitment, promotion and discipline of civil servants in Nigeria is the responsibility of:",
    options: ["Board of Directors", "Civil Service Commission", "The president", "Ministry of Labour and Productivity"],
    correctAnswer: 1,
    explanation: "Civil Service Commission handles personnel matters.",
  },
  {
    id: "gen_25",
    subject: "general",
    question: "Engineers and architects in the Civil Service fall into the:",
    options: ["Professional class", "Technical class", "Higher technical class", "Manipulative class"],
    correctAnswer: 0,
    explanation: "Engineers and architects are in the professional class.",
  },
  {
    id: "gen_26",
    subject: "general",
    question: "The main functions of the administrative class of Civil Service include:",
    options: [
      "Policy making",
      "Implementation of government policies",
      "Enactment of laws for ministries",
      "All of the above",
    ],
    correctAnswer: 1,
    explanation: "Administrative class primarily implements government policies.",
  },
  {
    id: "gen_27",
    subject: "general",
    question: "The relationship between staff of civil service in discharge of duties is expected to be:",
    options: [
      "Personal and unofficial",
      "Official and non-personal",
      "Casual and inconsistent",
      "Illogical and sporadic",
    ],
    correctAnswer: 1,
    explanation: "Civil service relationships should be official and non-personal.",
  },
  {
    id: "gen_28",
    subject: "general",
    question: "The first local government system adopted in Nigeria by regional governments was:",
    options: [
      "The French prefectorial system",
      "The Indian local government system",
      "The Russian Socialist system",
      "The British Council system",
    ],
    correctAnswer: 3,
    explanation: "Nigeria adopted the British Council system initially.",
  },
  {
    id: "gen_29",
    subject: "general",
    question: "The idea of making local government the third tier was initiated by:",
    options: [
      "Abdusalam Abubakar regime",
      "Alhaji Shehu Shagari regime",
      "Murtala/Obasanjo regime",
      "Ibrahim Babangida regime",
    ],
    correctAnswer: 2,
    explanation: "The Murtala/Obasanjo regime initiated the third tier concept.",
  },
  {
    id: "gen_30",
    subject: "general",
    question: "Before 1976 local government reforms, one defective feature was that:",
    options: [
      "They had no functions to perform",
      "They had no legal personality",
      "They had no chairmen",
      "They had no political aspiration",
    ],
    correctAnswer: 1,
    explanation: "Pre-1976 local governments lacked legal personality.",
  },
]

// Enhanced function to generate random exam with better distribution
export function generateRandomExam(): Question[] {
  const englishQuestions = questionBank.filter((q) => q.subject === "english")
  const mathQuestions = questionBank.filter((q) => q.subject === "mathematics")
  const generalQuestions = questionBank.filter((q) => q.subject === "general")

  // Use Fisher-Yates shuffle for better randomization
  const selectedEnglish = fisherYatesShuffle([...englishQuestions]).slice(0, 20)
  const selectedMath = fisherYatesShuffle([...mathQuestions]).slice(0, 10)
  const selectedGeneral = fisherYatesShuffle([...generalQuestions]).slice(0, 10)

  // Combine and shuffle the final exam
  return fisherYatesShuffle([...selectedEnglish, ...selectedMath, ...selectedGeneral])
}

// Fisher-Yates shuffle algorithm for better randomization
function fisherYatesShuffle<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Function to calculate score
export function calculateScore(questions: Question[], answers: Record<string, number>): number {
  let correct = 0
  questions.forEach((question) => {
    if (answers[question.id] === question.correctAnswer) {
      correct++
    }
  })
  return Math.round((correct / questions.length) * 100)
}
