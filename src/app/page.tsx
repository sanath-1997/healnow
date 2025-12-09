'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { HeartPulse } from 'lucide-react';
import { Payment } from '@/components/payment';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export default function Home() {
  const router = useRouter();

  const handleShowSuccess = () => {
    router.push('/payment');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <>
        <div className="absolute top-6 left-6 flex items-center gap-2 text-foreground/80">
          <HeartPulse className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold">Heal Now</h1>
        </div>
        <div className="text-center max-w-xl space-y-6 animate-in fade-in duration-500 mt-16 sm:mt-0">
          <div className="bg-background/80 p-6 rounded-lg border text-sm text-foreground/90 space-y-4">
            <p className="font-bold text-center text-base flex items-center justify-center">
              Please read this patiently. Patience is the Key{' '}
              <HeartPulse className="h-4 w-4 text-primary ml-2" />
            </p>
            <p>
              Frustration can feel incredibly heavy — whether it comes from personal struggles, professional pressure, or social expectations stacking up all at once 💭. Feeling exhausted doesn’t mean you’re weak; it simply means you’ve been carrying too much for too long 🖤.
            </p>
            <p>
              And yes, I can comfort you with warm, understanding words… but I know that alone won’t fix the situation. Even the love and support from friends, family, or peers can soothe your emotions, but they can’t solve the root of the problem. Temporary comfort helps you breathe, but it doesn’t create lasting change 🌿.
            </p>
            <p>
              What you truly need is a permanent solution — something that allows you to face the same challenges in the future with confidence, clarity, and emotional strength. A way to become the kind of person who remains steady even when life gets loud ✨.
            </p>
            <p>
              This PDF blog can help you do exactly that. The methods inside aren’t just motivational lines — they are practices that guide you out of this cycle and gradually shape you into someone stronger, calmer, and fully in control of your mind and life 🌟.
            </p>
            
            <div className="space-y-4 pt-4">
              <Label htmlFor="frustration-scale" className="font-bold text-base">
                On a scale of 1 - 10, how messed up are you?
              </Label>
              <Slider
                id="frustration-scale"
                defaultValue={[5]}
                min={1}
                max={10}
                step={1}
                className="my-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
                <span>6</span>
                <span>7</span>
                <span>8</span>
                <span>9</span>
                <span>10</span>
              </div>
            </div>
          </div>
          <Button size="lg" onClick={handleShowSuccess}>
            Get the Fix
          </Button>
        </div>
      </>
    </main>
  );
}
