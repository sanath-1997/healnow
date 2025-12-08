export type QuizOption = {
  text: string;
  score: number;
};

export type QuizQuestion = {
  id: number;
  text: string;
  options: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: "You're stuck in an endless traffic jam, already late for an important meeting.",
    options: [
      { text: "Take a few deep breaths and listen to a podcast.", score: 1 },
      { text: "Check maps for an alternate route, feeling anxious.", score: 2 },
      { text: "Repeatedly check the time, sighing and groaning.", score: 3 },
      { text: "Get angry and start honking the horn.", score: 4 },
    ],
  },
  {
    id: 2,
    text: "A colleague takes credit for your hard work during a team presentation.",
    options: [
      { text: "Address it calmly with them in private after the meeting.", score: 1 },
      { text: "Feel annoyed but say nothing, planning to talk to your manager later.", score: 2 },
      { text: "Make a sarcastic comment under your breath.", score: 3 },
      { text: "Interrupt the meeting to publicly correct them.", score: 4 },
    ],
  },
  {
    id: 3,
    text: "Your internet connection drops for the fifth time while you're on a critical video call.",
    options: [
      { text: "Apologize, calmly switch to your phone's hotspot, and continue.", score: 1 },
      { text: "Feel your blood pressure rising but try to troubleshoot quickly.", score: 2 },
      { text: "Slam your laptop shut in a moment of frustration.", score: 3 },
      { text: "Yell at your router as if it can hear you.", score: 4 },
    ],
  },
  {
    id: 4,
    text: "You assemble a piece of furniture, only to realize the last piece is on backward.",
    options: [
      { text: "Laugh it off and start disassembling it patiently.", score: 1 },
      { text: "Sigh deeply and take a break before fixing it.", score: 2 },
      { text: "Grumble about the terrible instructions and feel your mood sour.", score: 3 },
      { text: "Kick the furniture and consider leaving it half-finished.", score: 4 },
    ],
  },
  {
    id: 5,
    text: "Someone cuts in front of you in a long queue at the grocery store.",
    options: [
      { text: "Assume they didn't see you and let it go.", score: 1 },
      { text: "Politely tap them on the shoulder and point out the end of the line.", score: 2 },
      { text: "Glare at them and complain to the person behind you.", score: 3 },
      { text: "Loudly call them out for cutting the line.", score: 4 },
    ],
  },
  {
    id: 6,
    text: "You've explained a simple concept to someone three times, and they still don't get it.",
    options: [
      { text: "Try a new analogy or draw a diagram to explain it differently.", score: 1 },
      { text: "Take a pause and ask them what part is confusing.", score: 2 },
      { text: "Say 'Never mind, I'll do it myself' with an edge in your voice.", score: 3 },
      { text: "Raise your voice and ask 'How do you not understand this?!'", score: 4 },
    ],
  },
  {
    id: 7,
    text: "Your favorite team loses a championship game in the final seconds.",
    options: [
      { text: "Applaud the effort and congratulate the winning team's fans.", score: 1 },
      { text: "Feel disappointed for a while but move on with your day.", score: 2 },
      { text: "Mope around for the rest of the evening, replaying the loss.", score: 3 },
      { text: "Yell at the TV and blame the referees, ruining your night.", score: 4 },
    ],
  },
];

export const minScore = quizQuestions.length * 1;
export const maxScore = quizQuestions.length * 4;
