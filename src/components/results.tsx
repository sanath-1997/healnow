'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { minScore, maxScore } from '@/lib/quiz-data';

type ResultsProps = {
  score: number;
  onRestart: () => void;
};

type Interpretation = {
  title: string;
  description: string;
};

const getInterpretation = (percentage: number): Interpretation => {
  if (percentage <= 25) {
    return {
      title: 'Very Cool',
      description: 'You have the patience of a saint. Stress seems to just roll off your back.',
    };
  }
  if (percentage <= 50) {
    return {
      title: 'A Bit Warmed Up',
      description: "You handle most of life's annoyances well, but some things can get under your skin.",
    };
  }
  if (percentage <= 75) {
    return {
      title: 'Pretty Frustrated',
      description: "You're feeling the pressure, and it shows. Small things can easily set you off.",
    };
  }
  return {
    title: 'Boiling Over',
    description: "You're running on fumes and are highly stressed. It might be time to find healthy coping mechanisms.",
  };
};

export function Results({ score, onRestart }: ResultsProps) {
  const percentage = ((score - minScore) / (maxScore - minScore)) * 100;
  const interpretation = getInterpretation(percentage);

  return (
    <Card className="w-full max-w-2xl animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold text-primary-foreground bg-primary -m-6 p-6 rounded-t-lg">Your Frustration Score</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="text-center">
          <h3 className="text-3xl font-bold text-accent">{interpretation.title}</h3>
          <p className="text-muted-foreground">{interpretation.description}</p>
        </div>
        
        <div className="w-full space-y-2">
            <Progress value={percentage} className="h-4" />
            <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Calm</span>
                <span>Frustrated</span>
            </div>
        </div>

        <div className="bg-background/80 p-4 rounded-lg border text-sm text-foreground/90 space-y-4">
            <p className="font-bold text-center text-base">
                Please read this patiently. Patience is the Key{' '}
                <Heart className="inline-block h-4 w-4 text-red-500 fill-red-500 align-text-bottom" />
            </p>
             <p className="text-xs text-center text-muted-foreground italic">Disclaimer: The results of this quiz are not a professional diagnosis. For an accurate assessment of your mental health, please consult a qualified professional.</p>
            <p className="font-medium">You might have heard feel-good quotes from your friends, family, or peers like:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                "Sometimes life feels unbearably heavy—personal emotions, professional pressure, and social expectations all stacking up until it’s too much. Take a breath, pause, and allow yourself some kindness. Things are always gonna get worse before they get better."
            </blockquote>
            <p>It is nice and comforting to hear such things. <span className="font-bold">But here’s the truth:</span></p>
            <p>
                Comforting words can calm you for a moment, but they don’t solve the problem. The frustration returns, and we don’t want that cycle anymore. We don’t just need temporary relief—we need a real, permanent fix.
            </p>
            <p>
                And that’s exactly what this PDF blog is designed to help you with.
            </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button asChild size="lg" className="w-full md:w-auto">
            <a href="#" target="_blank" rel="noopener noreferrer">
              Get the PDF Blog for a Permanent Fix
            </a>
          </Button>
          <Button variant="outline" onClick={onRestart} className="w-full md:w-auto">
            Take the Quiz Again
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
