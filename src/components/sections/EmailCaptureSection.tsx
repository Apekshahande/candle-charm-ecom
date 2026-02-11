import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const EmailCaptureSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Welcome to Canymix!',
        description: 'Check your email for your 10% discount code.',
      });
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-card rounded-3xl p-8 lg:p-12 text-center border border-border/50 shadow-warm">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-warm mb-6">
              <Mail className="w-8 h-8 text-primary-foreground" />
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
              Get <span className="bg-gradient-warm bg-clip-text text-transparent">10% Off</span> Your First Order
            </h2>

            <p className="text-lg text-muted-foreground font-light mb-8 max-w-2xl mx-auto">
              Join our community and be the first to know about new collections, exclusive offers, and candle care tips
            </p>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-12 rounded-full px-6 text-base"
                />
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="rounded-full bg-gradient-warm hover:shadow-warm transition-all text-primary-foreground whitespace-nowrap"
                >
                  {isSubmitting ? 'Subscribing...' : 'Get My Discount'}
                  {!isSubmitting && <Sparkles className="w-5 h-5 ml-2" />}
                </Button>
              </div>
            </form>

            {/* Trust Badge */}
            <p className="text-sm text-muted-foreground font-light mt-6">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmailCaptureSection;
