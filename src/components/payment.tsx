'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

export function Payment() {
  const [showDiscount, setShowDiscount] = useState(false);
  const [showDiscountQuestion, setShowDiscountQuestion] = useState(false);

  const regularPrice = 199;
  const discountedPrice = 39;

  const handleApplyDiscount = () => {
    setShowDiscount(true);
    setShowDiscountQuestion(false);
  }

  return (
    <Card className="w-full max-w-lg animate-in fade-in duration-500">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold">Get The Permanent Fix</CardTitle>
        <CardDescription className="text-lg">
          A no-nonsense guide to overcoming frustration and finding lasting peace.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-6 flex flex-col items-center text-center">
                <h3 className="text-2xl font-bold">The Complete Guide</h3>
                <p className="text-5xl font-bold my-4">
                    ₹{showDiscount ? discountedPrice : regularPrice}
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm mb-6">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /><span>Actionable strategies</span></li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /><span>Real-life examples</span></li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /><span>Permanent solutions</span></li>
                </ul>
                <Button size="lg" className="w-full">
                    Buy Now for ₹{showDiscount ? discountedPrice : regularPrice}
                </Button>
                
                {!showDiscount && !showDiscountQuestion && (
                    <Button
                        size="lg"
                        onClick={() => setShowDiscountQuestion(true)}
                        className="w-full mt-4 bg-yellow-400 text-yellow-900 hover:bg-yellow-500"
                    >
                        Apply Discount
                    </Button>
                )}

                {showDiscountQuestion && (
                  <div className="w-full mt-4 text-center">
                    <p className="font-semibold mb-4">Will you follow the blog closely?</p>
                    <div className="space-y-2">
                        <Button size="lg" className="w-full" onClick={handleApplyDiscount}>
                            Yes I will definetly
                        </Button>
                        <Button size="lg" variant="outline" className="w-full" onClick={handleApplyDiscount}>
                            Yes I will try
                        </Button>
                    </div>
                  </div>
                )}

                {showDiscount && (
                    <Badge variant="secondary" className="mt-4">
                        🎉 Discount Applied!
                    </Badge>
                )}
            </div>
        </div>
        <p className="text-xs text-muted-foreground text-center">
            You will be redirected to a secure payment gateway. All major credit cards are accepted.
        </p>
      </CardContent>
    </Card>
  );
}
