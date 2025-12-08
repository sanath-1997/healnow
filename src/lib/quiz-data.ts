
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
    text: "A friend cancels plans on you last minute. How do you react?",
    options: [
      { text: "No worries! We can reschedule. Hope everything is okay.", score: 1 },
      { text: "A bit of a bummer, but I understand. Let's find another time.", score: 2 },
      { text: "Feel pretty annoyed and let them know it wasn't cool.", score: 3 },
      { text: "Internalize it and decide you're done making plans with them.", score: 4 },
    ],
  },
  {
    id: 2,
    text: "You're at a party where you hardly know anyone. What's your move?",
    options: [
      { text: "Start introducing myself and try to make new friends.", score: 1 },
      { text: "Find one or two people who seem approachable and stick with them.", score: 2 },
      { text: "Mostly keep to myself and wait for someone to talk to me.", score: 3 },
      { text: "Feel overwhelmed and find an excuse to leave early.", score: 4 },
    ],
  },
  {
    id: 3,
    text: "Your partner brings up a sensitive topic you'd rather avoid. You...",
    options: [
      { text: "Take a deep breath and engage in the conversation openly.", score: 1 },
      { text: "Hesitate, but agree to talk about it because it's important to them.", score: 2 },
      { text: "Try to change the subject or say 'now is not a good time.'", score: 3 },
      { text: "Shut down or get defensive, making it clear you won't discuss it.", score: 4 },
    ],
  },
  {
    id: 4,
    text: "You have a disagreement with a close family member. How do you handle it?",
    options: [
      { text: "Listen to their side and look for a compromise.", score: 1 },
      { text: "Agree to disagree to keep the peace, but still feel a bit tense.", score: 2 },
      { text: "Argue my point until they see things my way.", score: 3 },
      { text: "Give them the silent treatment for a while.", score: 4 },
    ],
  },
  {
    id: 5,
    text: "A colleague takes credit for your idea in a meeting. Your reaction is to:",
    options: [
      { text: "Address it calmly later, maybe with a manager, to clarify your contribution.", score: 1 },
      { text: "Subtly mention your involvement on a related point during the meeting.", score: 2 },
      { text: "Fume silently and complain to other coworkers afterward.", score: 3 },
      { text: "Confront them publicly during or immediately after the meeting.", score: 4 },
    ],
  },
  {
    id: 6,
    text: "Someone posts something on social media you strongly disagree with. You...",
    options: [
      { text: "Just scroll past it. It's not worth the energy.", score: 1 },
      { text: "Consider their perspective, even if I don't agree.", score: 2 },
      { text: "Leave a comment explaining exactly why they are wrong.", score: 3 },
      { text: "Get into a lengthy, heated debate in the comments section.", score: 4 },
    ],
  },
  {
    id: 7,
    text: "You feel like you're putting more effort into a friendship than the other person. You:",
    options: [
      { text: "Talk to them about it, expressing how you feel without blaming them.", score: 1 },
      { text: "Pull back a bit to see if they initiate contact more.", score: 2 },
      { text: "Become passive-aggressive, hoping they'll get the hint.", score: 3 },
      { text: "Quietly decide the friendship is over and cut them off.", score: 4 },
    ],
  },
];

export const minScore = quizQuestions.length * 1;
export const maxScore = quizQuestions.length * 4;
