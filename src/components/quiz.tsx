'use client';

import { useState } from 'react';
import { quizQuestions, QuizQuestion, QuizOption } from '@/lib/quiz-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

type QuizProps = {
  onComplete: (score: number) => void;
};

export function Quiz({ onComplete }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const totalScore = newAnswers.reduce((sum, current) => sum + current, 0);
      onComplete(totalScore);
    }
  };

  const currentQuestion: QuizQuestion = quizQuestions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  return (
    <Card className="w-full max-w-2xl animate-in fade-in duration-500">
      <CardHeader className="pb-4">
        <div className="space-y-2">
            <CardDescription className="text-center font-medium">Question {currentQuestionIndex + 1} of {quizQuestions.length}</CardDescription>
            <Progress value={progressPercentage} className="w-full" />
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-2 text-center space-y-6">
        <CardTitle className="text-xl md:text-2xl">{currentQuestion.text}</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option: QuizOption, index: number) => (
            <Button
              key={index}
              variant="outline"
              size="lg"
              className="h-auto justify-start text-left whitespace-normal py-4"
              onClick={() => handleAnswer(option.score)}
            >
              <span className="font-bold mr-3">{String.fromCharCode(65 + index)}.</span>
              <span>{option.text}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
