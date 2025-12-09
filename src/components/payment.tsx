'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// This is a workaround for the fact that the Razorpay script is loaded externally
// and the TypeScript compiler doesn't know about the `Razorpay` global object.
declare const window: any;

export function Payment() {
  const [showDiscount, setShowDiscount] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const regularPrice = 199;
  const discountedPrice = 39;
  const [displayPrice, setDisplayPrice] = useState(regularPrice);

  useEffect(() => {
    if (searchParams.get('discount') === 'true') {
      setShowDiscount(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (showDiscount) {
      let currentPrice = regularPrice;
      const interval = setInterval(() => {
        if (currentPrice > discountedPrice) {
          const decrement = Math.max(1, Math.ceil((currentPrice - discountedPrice) / 10));
          currentPrice = Math.max(discountedPrice, currentPrice - decrement);
          setDisplayPrice(currentPrice);
        } else {
          clearInterval(interval);
        }
      }, 50); // Adjust speed of animation here

      return () => clearInterval(interval);
    }
  }, [showDiscount]);

  const handlePayment = () => {
    router.push('/success');
    
    /*
    if (typeof window.Razorpay === 'undefined') {
        toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "Razorpay script not loaded. Please check your internet connection and try again."
        });
        return;
    }

    const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'YOUR_KEY_ID', // Replace with your Key ID
        amount: (showDiscount ? discountedPrice : regularPrice) * 100,
        currency: 'INR',
        name: 'Heal Now',
        description: 'The Complete Guide to a Permanent Fix',
        // image: '/logo.png', // URL to your logo
        handler: function (response: any) {
            // This function is called after the payment is successful
            console.log(response);
            toast({
                title: "Payment Successful!",
                description: `Payment ID: ${response.razorpay_payment_id}`,
            });
            // Redirect to a success page
            router.push('/success');
        },
        prefill: {
            // We recommend using the prefill option to auto-fill customer's contact information.
            name: 'John Doe',
            email: 'john.doe@example.com',
            contact: '9999999999',
        },
        notes: {
            address: 'Razorpay Corporate Office',
        },
        theme: {
            color: '#4DB6AC', // Corresponds to your primary theme color
        },
    };

    const rzp1 = new window.Razorpay(options);
    
    rzp1.on('payment.failed', function (response: any) {
        // This function is called if the payment fails
        console.error(response.error);
        toast({
            variant: "destructive",
            title: "Payment Failed",
            description: response.error.description || 'Something went wrong.',
        });
    });

    rzp1.open();
    */
  };

  const finalPrice = showDiscount ? discountedPrice : regularPrice;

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
                <div className="my-4">
                  {showDiscount ? (
                     <div className="flex items-baseline justify-center gap-2">
                        <p className="text-3xl font-bold text-muted-foreground line-through">
                           ₹{regularPrice}
                        </p>
                        <p className="text-5xl font-bold">
                           ₹{displayPrice}
                        </p>
                     </div>
                  ) : (
                     <p className="text-5xl font-bold">
                        ₹{displayPrice}
                     </p>
                  )}
                </div>

                <ul className="space-y-2 text-muted-foreground text-sm mb-6">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /><span>Actionable strategies</span></li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /><span>Real-life examples</span></li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /><span>Permanent solutions</span></li>
                </ul>
                <Button size="lg" className="w-full" onClick={handlePayment}>
                    Buy Now for ₹{finalPrice}
                </Button>
                
                {!showDiscount && (
                    <Button
                        onClick={() => router.push('/discount')}
                        className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                        I need Discount
                    </Button>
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
