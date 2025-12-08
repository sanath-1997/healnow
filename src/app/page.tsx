'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Quiz } from '@/components/quiz';
import { Results } from '@/components/results';
import { Payment } from '@/components/payment';
import { HeartPulse } from 'lucide-react';

export default function Home() {
  const [gameState, setGameState] = useState<'landing' | 'quiz' | 'results' | 'payment'>('landing');
  const [score, setScore] = useState(0);

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setGameState('results');
  };
  
  const handleShowPayment = () => {
    setGameState('payment');
  }

  const handleRestart = () => {
    setScore(0);
    setGameState('landing');
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      {gameState === 'landing' && (
        <>
          <div className="absolute top-6 left-6 flex items-center gap-2 text-foreground/80">
            <HeartPulse className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Heal Now</h1>
          </div>
          <div className="text-center max-w-xl space-y-6 animate-in fade-in duration-500">
            <h2 className="text-3xl md:text-4xl font-bold">
              How messed up are you ?
            </h2>
            <p className="text-lg text-muted-foreground">
              Before we proceed, let's check how messed up you are with this small 7-question quiz. It won't take much time.
            </p>
            <Button size="lg" onClick={() => setGameState('quiz')}>
              Go to Quiz
            </Button>
          </div>
        </>
      )}

      {gameState === 'quiz' && <Quiz onComplete={handleQuizComplete} />}
      
      {gameState === 'results' && <Results score={score} onGetFix={handleShowPayment} />}

      {gameState === 'payment' && <Payment />}
    </main>
  );
}
