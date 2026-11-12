import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Shield, TrendingUp, CreditCard, Users, Star, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Secure Banking',
    description: 'Bank-grade security with 256-bit encryption and multi-factor authentication.',
  },
  {
    icon: TrendingUp,
    title: 'Smart Investments',
    description: 'AI-powered investment recommendations tailored to your financial goals.',
  },
  {
    icon: CreditCard,
    title: 'Easy Payments',
    description: 'Seamless payments and transfers with our intuitive mobile app.',
  },
  {
    icon: Users,
    title: '24/7 Support',
    description: 'Expert financial advisors available around the clock to help you.',
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Small Business Owner',
    content: 'FinanceHub has transformed how I manage my business finances. The investment tools are incredible!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    content: 'The best banking experience I\'ve ever had. Clean interface and excellent customer service.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Manager',
    content: 'Their insurance options gave me peace of mind. Highly recommend for comprehensive financial services.',
    rating: 5,
  },
];

const services = [
  {
    title: 'Personal Banking',
    description: 'Checking and savings accounts with competitive rates',
    features: ['No monthly fees', 'Free ATM access', 'Mobile banking'],
  },
  {
    title: 'Investment Services',
    description: 'Build wealth with our diverse investment portfolio',
    features: ['Robo-advisory', 'Stock trading', 'Retirement planning'],
  },
  {
    title: 'Insurance Coverage',
    description: 'Protect what matters most with comprehensive insurance',
    features: ['Life insurance', 'Auto insurance', 'Home insurance'],
  },
];

export function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="w-fit">
              Trusted by 100,000+ customers
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Your Complete Financial Partner
            </h1>
            <p className="text-lg text-muted-foreground">
              Banking, insurance, and investment services all in one place. 
              Experience the future of personal finance with FinanceHub.
            </p>
            <div className="flex gap-4">
              <Button size="lg">Get Started Today</Button>
              <Button variant="outline" size="lg">Learn More</Button>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1559067096-49ebca3406aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBpbnZlc3RtZW50JTIwZ3Jvd3RofGVufDF8fHx8MTc1NzUwNzk5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Financial growth chart"
              className="rounded-lg shadow-2xl w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Why Choose FinanceHub?</h2>
          <p className="text-muted-foreground mt-4">
            We provide everything you need to manage your finances effectively
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Our Services</h2>
          <p className="text-muted-foreground mt-4">
            Comprehensive financial solutions for every stage of life
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-4">Learn More</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">What Our Customers Say</h2>
          <p className="text-muted-foreground mt-4">
            Join thousands of satisfied customers who trust FinanceHub
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex gap-1 mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-base">
                  "{testimonial.content}"
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-lg text-muted-foreground mb-6">
          Join FinanceHub today and take control of your financial future
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg">Open an Account</Button>
          <Button variant="outline" size="lg">Schedule a Consultation</Button>
        </div>
      </section>
    </div>
  );
}