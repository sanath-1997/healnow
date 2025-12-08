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
    text: "How have you been feeling emotionally this past week?",
    options: [
      { text: "Mostly positive and energetic.", score: 1 },
      { text: "Generally okay, with some ups and downs.", score: 2 },
      { text: "A bit low and more stressed than usual.", score: 3 },
      { text: "Overwhelmed and emotionally drained.", score: 4 },
    ],
  },
  {
    id: 2,
    text: "When was the last time you did something just for fun?",
    options: [
      { text: "Just yesterday, I make time for it.", score: 1 },
      { text: "Within the last week.", score: 2 },
      { text: "It's been a few weeks.", score: 3 },
      { text: "I honestly can't remember.", score: 4 },
    ],
  },
  {
    id: 3,
    text: "How connected do you feel to the people around you?",
    options: [
      { text: "Very connected, I talk to friends/family regularly.", score: 1 },
      { text: "Fairly connected, though sometimes I feel a bit distant.", score: 2 },
      { text: "A little isolated, I haven't reached out much.", score: 3 },
      { text: "Quite lonely and disconnected from others.", score: 4 },
    ],
  },
  {
    id: 4,
    text: "How has your sleep quality been recently?",
    options: [
      { text: "Great, I wake up feeling rested.", score: 1 },
      { text: "It's been alright, a little restless some nights.", score: 2 },
      { text: "Not great, I often wake up tired.", score: 3 },
      { text: "Poor, I've been struggling to sleep well at all.", score: 4 },
    ],
  },
  {
    id: 5,
    text: "How do you typically react to unexpected setbacks?",
    options: [
      { text: "I see it as a challenge and adapt my plan.", score: 1 },
      { text: "It's frustrating, but I figure out a way to move forward.", score: 2 },
      { text: "I get discouraged and it can ruin my mood for a while.", score: 3 },
      { text: "I feel like giving up and it completely throws me off.", score: 4 },
    ],
  },
  {
    id: 6,
    text: "How often are you able to just sit and relax, without feeling guilty?",
    options: [
      { text: "Daily. I prioritize my downtime.", score: 1 },
      { text: "A few times a week.", score: 2 },
      { text: "Rarely. I always feel like I should be doing something.", score: 3 },
      { text: "Never. Relaxing feels like a waste of time.", score: 4 },
    ],
  },
  {
    id: 7,
    text: "How would you describe your current outlook on the future?",
    options: [
      { text: "Optimistic and excited about what's to come.", score: 1 },
      { text: "Hopeful, but also a little uncertain.", score: 2 },
      { text: "A bit pessimistic and worried.", score: 3 },
      { text: "Dread-filled and very anxious.", score: 4 },
    ],
  },
];

export const minScore = quizQuestions.length * 1;
export const maxScore = quizQuestions.length * 4;
