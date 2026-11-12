import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { useToast } from '../ui/notification-system';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Headphones,
  FileText,
  CreditCard,
  Shield,
  Globe,
  Send
} from 'lucide-react';

export function ContactUs() {
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: ''
  });

  const contactMethods = [
    {
      icon: Phone,
      title: '24/7 Phone Support',
      description: 'Speak with our experts anytime',
      value: '+1 (800) 123-4567',
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get detailed assistance via email',
      value: 'support@finstack.com',
      action: 'Send Email'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      value: 'Available 24/7',
      action: 'Start Chat'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      description: 'Find a branch near you',
      value: '500+ Locations Worldwide',
      action: 'Find Branch'
    }
  ];

  const supportCategories = [
    { icon: CreditCard, title: 'Account & Cards', description: 'Account management, card issues, transactions' },
    { icon: Shield, title: 'Security & Fraud', description: 'Security concerns, fraud reports, account protection' },
    { icon: FileText, title: 'Loans & Mortgages', description: 'Loan applications, payments, refinancing' },
    { icon: Globe, title: 'Online Banking', description: 'Website issues, mobile app support, digital services' }
  ];

  const officeHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM EST' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM EST' },
    { day: 'Sunday', hours: '12:00 PM - 4:00 PM EST' },
    { day: 'Emergency Support', hours: '24/7 Available' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Validation Error', 'Please fill in all required fields');
      return;
    }

    // Simulate form submission
    toast.success('Message Sent', 'Your message has been sent successfully! We\'ll respond within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: '',
      message: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Contact Us</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
          We're here to help! Reach out to our support team for assistance with your banking needs.
        </p>
      </div>

      {/* Contact Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60 hover:shadow-lg transition-all duration-200">
              <CardContent className="p-6 text-center">
                <Icon className="w-8 h-8 text-slate-600 dark:text-slate-300 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{method.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{method.description}</p>
                <p className="font-medium text-slate-900 dark:text-white mb-4">{method.value}</p>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => toast.info('Feature Access', `${method.action} feature would open here`)}
                  className="w-full"
                >
                  {method.action}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Send className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              Send us a Message
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                    Full Name *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                    Phone Number
                  </label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-700"
                  >
                    <option value="">Select a category</option>
                    <option value="account">Account & Cards</option>
                    <option value="security">Security & Fraud</option>
                    <option value="loans">Loans & Mortgages</option>
                    <option value="digital">Online Banking</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                  Subject
                </label>
                <Input
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  placeholder="Brief description of your inquiry"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                  Message *
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Please describe your inquiry in detail..."
                  rows={5}
                />
              </div>

              <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Support Categories & Hours */}
        <div className="space-y-6">
          {/* Support Categories */}
          <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Headphones className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                Support Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div key={index} className="flex gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <Icon className="w-5 h-5 text-slate-600 dark:text-slate-300 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">{category.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{category.description}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Office Hours */}
          <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                Support Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {officeHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                  <span className="font-medium text-slate-900 dark:text-white">{schedule.day}</span>
                  <Badge variant={schedule.day === 'Emergency Support' ? 'default' : 'secondary'}>
                    {schedule.hours}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Tips */}
      <Card className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border-slate-200/60 dark:border-slate-600/60">
        <CardContent className="p-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Before You Contact Us</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-300">
            <ul className="space-y-2">
              <li>• Check our FAQ section for quick answers</li>
              <li>• Have your account number ready</li>
              <li>• Describe your issue in detail</li>
            </ul>
            <ul className="space-y-2">
              <li>• Include relevant transaction details</li>
              <li>• Mention any error messages you've seen</li>
              <li>• Note the device/browser you're using</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}