import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  Handshake, 
  Shield, 
  TrendingUp,
  Heart,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAlert } from '../ui/notification-system';


export function AboutUs() {
  const { showInfo } = useAlert();
  const navigate = useNavigate();

  const stats = [
    { label: 'Years of Excellence', value: '25+', icon: Award },
    { label: 'Active Customers', value: '2.5M+', icon: Users },
    { label: 'Countries Served', value: '50+', icon: Globe },
    { label: 'Assets Under Management', value: '$125B', icon: TrendingUp },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'Your financial security is our top priority. We employ bank-grade security measures and encryption to protect your data and transactions.'
    },
    {
      icon: Heart,
      title: 'Customer Centric',
      description: 'Every decision we make is centered around providing exceptional service and value to our customers. Your success is our success.'
    },
    {
      icon: Handshake,
      title: 'Trust & Transparency',
      description: 'We believe in building lasting relationships through honest communication, fair pricing, and transparent business practices.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We continuously innovate to provide cutting-edge financial solutions that adapt to the changing needs of modern banking.'
    }
  ];

  const achievements = [
    'Best Digital Banking Platform 2024',
    'Top Customer Satisfaction Award',
    'Excellence in Financial Innovation',
    'Sustainable Banking Leader',
    'Best Mobile Banking App',
    'Outstanding Security Standards'
  ];

  const handleLearnMore = () => {
    showInfo(
      'Learn More About FinStack',
      `Discover everything FinStack has to offer:

• Personal Banking: Checking, savings, and specialized accounts
• Business Banking: Solutions for businesses of all sizes  
• Investment Services: Wealth management and portfolio advice
• Loan Products: Personal, auto, home, and business loans
• Insurance Services: Life, auto, home, and health insurance
• Digital Tools: Award-winning mobile app and online banking

Visit our website sections:
• Products & Services: Detailed information about all offerings
• Financial Education: Resources to help you make informed decisions
• Customer Stories: Real experiences from satisfied customers
• Security Center: Learn about our industry-leading security
• Support: 24/7 assistance when you need it

Contact us at 1-800-BSTACK-1 for personalized assistance.`
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">About FinStack</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
          Leading the future of digital banking with innovative solutions, exceptional service, 
          and unwavering commitment to our customers' financial success.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60 hover:shadow-lg transition-all duration-200">
              <CardContent className="p-6 text-center">
                <Icon className="w-8 h-8 text-slate-600 dark:text-slate-300 mx-auto mb-3" />
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Target className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              To democratize access to comprehensive financial services by providing innovative, 
              secure, and user-friendly banking solutions that empower individuals and businesses 
              to achieve their financial goals and build lasting prosperity.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              Our Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              To be the world's most trusted and innovative digital banking platform, 
              setting new standards for financial excellence while creating a more 
              inclusive and sustainable financial ecosystem for future generations.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Values */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
        <CardHeader>
          <CardTitle>Our Core Values</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Story */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
        <CardHeader>
          <CardTitle>Our Story</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Founded in 1999 by a team of financial experts and technology innovators, FinStack began 
            with a simple yet powerful vision: to make banking more accessible, transparent, and beneficial 
            for everyone. What started as a small community bank has evolved into a leading digital 
            financial institution serving millions of customers worldwide.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Our journey has been marked by continuous innovation, from pioneering online banking services 
            in the early 2000s to developing cutting-edge mobile applications and AI-powered financial 
            advisory services. Throughout our evolution, we've remained committed to our founding principles 
            of integrity, innovation, and customer-first service.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Today, FinStack stands as a testament to what's possible when technology meets human-centered 
            design. We're not just a bank; we're a financial partner dedicated to helping our customers 
            navigate their financial journey with confidence and success.
          </p>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Award className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            Awards & Recognition
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {achievements.map((achievement, index) => (
              <Badge key={index} variant="secondary" className="p-3 justify-start">
                <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                {achievement}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border-slate-200/60 dark:border-slate-600/60">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to Join Our Journey?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto">
            Experience the future of banking with FinStack. Join millions of satisfied customers 
            who trust us with their financial needs.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900" onClick={() => navigate('/open-account')}>
              Open Account
            </Button>
            <Button variant="outline" size="lg" onClick={handleLearnMore}>
              Learn More
            </Button>
          </div>
        </CardContent>
      </Card>


    </div>
  );
}