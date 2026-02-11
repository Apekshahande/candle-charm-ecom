import { useState } from 'react';
import TestimonialCard from '@/components/TestimonialCard';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      rating: 5,
      review: 'These candles are absolutely divine! The lavender scent helps me relax after a long day. The burn time is incredible - totally worth every rupee.',
    },
    {
      name: 'Rahul Mehta',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      rating: 5,
      review: 'Bought these as a gift for my wife and she loves them! The packaging is beautiful and the quality is top-notch. Will definitely order again.',
    },
    {
      name: 'Anjali Reddy',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali',
      rating: 4,
      review: 'Great products! The cinnamon candle makes my home smell amazing. Customer service was very helpful with my order. Highly recommend!',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
            What Our <span className="bg-gradient-warm bg-clip-text text-transparent">Customers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Join thousands of happy customers who've transformed their spaces
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Testimonial Card */}
            <div className="mb-8">
              <TestimonialCard {...testimonials[currentIndex]} />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'bg-primary w-8'
                        : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
