'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse } from 'lucide-react';

export default function DiscountPage() {
  const router = useRouter();

  const handleApplyDiscount = () => {
    router.push('/payment?discount=true');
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
            <CardTitle className="text-2xl font-bold">Will you follow the practices closely?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button size="lg" className="w-full" onClick={handleApplyDiscount}>
              Yes I will definetly
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={handleApplyDiscount}>
              Yes I will try
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}