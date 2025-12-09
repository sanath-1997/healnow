
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { HeartPulse } from 'lucide-react';

export default function IntroPage() {
  const router = useRouter();

  const handleShowSuccess = () => {
    router.push('/payment');
  };

  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute top-6 left-6 flex items-center gap-2 text-foreground/80">
        <HeartPulse className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold">Heal Now</h1>
      </div>
      <main className="flex min-h-screen flex-col items-center justify-center p-4 pt-24 sm:p-8">
        <div className="text-center max-w-xl space-y-6 animate-in fade-in duration-500">
          <div className="bg-background/80 p-6 rounded-lg border text-lg text-foreground/90 space-y-4">
            <p className="font-bold text-center text-xl flex items-center justify-center bg-red-500/10 text-red-700 p-3 rounded-md">
              Please read this patiently. Patience is the Key
              <HeartPulse className="h-4 w-4 text-red-700 ml-2" />
            </p>
            <p>
              Frustration can feel incredibly heavy — whether it rises from personal struggles, professional pressure, or social expectations stacking up all at once 💭. Feeling exhausted doesn’t mean you’re weak; it simply means you’ve been carrying too much for too long 🖤.
            </p>
            <p>
              And even though I can comfort you more, I know that comfort alone won’t fix the situation. The love and support from friends, family, or peers can soothe your heart for a moment, but they can’t heal the root of the problem. Temporary comfort helps you breathe… but it doesn’t create lasting change 🌿.
            </p>
            <p>
             What you truly need is a permanent solution — something that gives you the strength to face future challenges with confidence, clarity, and emotional balance. A way to become the kind of person who stays calm, steady, and centered even when life becomes loud and overwhelming ✨.
            </p>
            <p>
              This PDF blog is designed to help you do exactly that. The methods inside aren’t just motivational quotes — they’re real practices that guide you out of this cycle and gradually shape you into someone stronger, calmer, and fully in control of your mind and your life 🌟.
            </p>
          </div>
          <Button size="lg" onClick={handleShowSuccess}>
            Get the Fix
          </Button>
        </div>
      </main>
    </div>
  );
}
