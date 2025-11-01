import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Clock, MessageSquare, HelpCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [contactInfo, setContactInfo] = useState([
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'Email Us',
      content: 'support@candleglow.com',
      description: 'We reply within 24 hours',
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Call Us',
      content: '(555) 123-4567',
      description: 'Mon-Fri, 9am-6pm EST',
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Visit Us',
      content: '123 Candle Lane, Brooklyn, NY 11201',
      description: 'By appointment only',
    },
  ]);

  const [faqs, setFaqs] = useState<Array<{question: string, answer: string}>>([]);

  useEffect(() => {
    const allFaqs = [
      {
        question: 'What are your shipping times?',
        answer: `Orders typically ship within ${Math.floor(Math.random() * 3) + 1}-${Math.floor(Math.random() * 3) + 3} business days. Standard shipping takes ${Math.floor(Math.random() * 3) + 5}-${Math.floor(Math.random() * 3) + 7} business days.`,
      },
      {
        question: 'Do you offer custom candles?',
        answer: 'Yes! We offer custom candles for events and special occasions. Contact us for details and minimum order quantities.',
      },
      {
        question: 'What is your return policy?',
        answer: `We offer a ${Math.floor(Math.random() * 20) + 20}-day satisfaction guarantee. If you're not happy, we'll make it right with a full refund or replacement.`,
      },
      {
        question: 'Are your candles eco-friendly?',
        answer: 'Absolutely! We use 100% natural soy wax, cotton wicks, and recyclable packaging. All our products are sustainably sourced.',
      },
      {
        question: 'How long do your candles burn?',
        answer: `Our candles burn for ${Math.floor(Math.random() * 15) + 35}-${Math.floor(Math.random() * 15) + 50}+ hours depending on the size and proper care.`,
      },
      {
        question: 'Do you ship internationally?',
        answer: Math.random() > 0.5 ? 'Yes, we ship to select international destinations. Contact us for details.' : 'Currently, we ship within the US and Canada. International shipping coming soon!',
      },
    ];

    setFaqs(allFaqs.sort(() => Math.random() - 0.5).slice(0, 6));

    const randomPhone = `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
    const streets = ['Candle Lane', 'Flame Street', 'Glow Avenue', 'Aroma Boulevard'];
    const cities = ['Brooklyn, NY', 'Austin, TX', 'Portland, OR', 'Seattle, WA'];
    const randomAddress = `${Math.floor(Math.random() * 999) + 1} ${streets[Math.floor(Math.random() * streets.length)]}, ${cities[Math.floor(Math.random() * cities.length)]} ${Math.floor(Math.random() * 90000) + 10000}`;

    setContactInfo([
      {
        icon: <Mail className="h-6 w-6" />,
        title: 'Email Us',
        content: 'support@candleglow.com',
        description: 'We reply within 24 hours',
      },
      {
        icon: <Phone className="h-6 w-6" />,
        title: 'Call Us',
        content: randomPhone,
        description: 'Mon-Fri, 9am-6pm EST',
      },
      {
        icon: <MapPin className="h-6 w-6" />,
        title: 'Visit Us',
        content: randomAddress,
        description: 'By appointment only',
      },
    ]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message Sent!',
      description: 'We\'ll get back to you within 24 hours.',
    });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions or feedback? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <MessageSquare className="h-6 w-6 text-primary mr-2" />
                  <h2 className="text-2xl font-bold">Send Us a Message</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Subject *</label>
                    <Input
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message *</label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us more..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border hover:border-primary transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 rounded-full p-3 text-primary">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-foreground font-medium">{info.content}</p>
                        <p className="text-sm text-muted-foreground mt-1">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="h-6 w-6 text-primary mr-2" />
                  <h3 className="font-semibold">Business Hours</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium">Closed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border overflow-hidden">
              <div className="h-64 bg-muted flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Map View</p>
                  <p className="text-sm text-muted-foreground">{contactInfo[2].content}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center mb-4">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Quick answers to common questions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
