
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  const handleOptionClick = () => {
    router.push('/intro');
  };

  return (
    <div className="relative min-h-screen w-full">
       <div className="absolute top-6 left-6 flex items-center gap-2 text-foreground/80">
        <HeartPulse className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold">Heal Now</h1>
      </div>
      <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
        <Card className="w-full max-w-md animate-in fade-in duration-500">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">How messed up are you in life?</CardTitle>
            <CardDescription>Choose the option that best describes you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button size="lg" className="w-full justify-between" onClick={handleOptionClick}>
              <span>A. Just a little stressed 😊</span>
              <span className="text-xs text-primary-foreground/70">Least</span>
            </Button>
            <Button size="lg" className="w-full justify-between" onClick={handleOptionClick}>
              <span>B. Feeling pretty overwhelmed 😟</span>
              <span></span>
            </Button>
            <Button size="lg" className="w-full justify-between" onClick={handleOptionClick}>
              <span>C. It's getting hard to handle 😥</span>
              <span></span>
            </Button>
            <Button size="lg" className="w-full justify-between" onClick={handleOptionClick}>
              <span>D. I'm at my breaking point 😭</span>
              <span className="text-xs text-primary-foreground/70">Most</span>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
