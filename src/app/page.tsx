'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Payment } from '@/components/payment';
import { Heart } from 'lucide-react';
import { HeartPulse } from 'lucide-react';

export default function Home() {
  const [showPayment, setShowPayment] = useState(false);

  const handleShowPayment = () => {
    setShowPayment(true);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
       <div className="absolute top-6 left-6 flex items-center gap-2 text-foreground/80">
          <HeartPulse className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold">Heal Now</h1>
        </div>
      {!showPayment ? (
        <div className="text-center max-w-xl space-y-6 animate-in fade-in duration-500 mt-16 sm:mt-0">
           <div className="bg-background/80 p-4 rounded-lg border text-sm text-foreground/90 space-y-4">
              <p className="font-bold text-center text-base">
                  Please read this patiently. Patience is the Key{' '}
                  <Heart className="inline-block h-4 w-4 text-red-500 fill-red-500 align-text-bottom" />
              </p>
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
          <Button size="lg" onClick={handleShowPayment}>
            Get the Fix
          </Button>
        </div>
      ) : (
        <Payment />
      )}
    </main>
  );
}
