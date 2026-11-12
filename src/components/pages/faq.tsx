import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { useToast } from '../ui/notification-system';
import { 
  Search, 
  CreditCard, 
  Shield, 
  Smartphone, 
  DollarSign,
  FileText,
  Clock,
  HelpCircle,
  MessageCircle,
  Phone
} from 'lucide-react';

export function FAQ() {
  const toast = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories', icon: HelpCircle },
    { id: 'accounts', name: 'Accounts & Cards', icon: CreditCard },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'mobile', name: 'Mobile Banking', icon: Smartphone },
    { id: 'fees', name: 'Fees & Charges', icon: DollarSign },
    { id: 'loans', name: 'Loans & Credit', icon: FileText }
  ];

  const faqs = [
    {
      category: 'accounts',
      question: 'How do I open a new checking account?',
      answer: 'You can open a new checking account in several ways: online through our website, via our mobile app, by visiting any branch, or by calling our customer service at 1-800-123-4567. You\'ll need a valid ID, Social Security number, and an initial deposit of $25.'
    },
    {
      category: 'accounts',
      question: 'What are the minimum balance requirements?',
      answer: 'Our Basic Checking account has no minimum balance requirement. Premium Checking requires a $1,000 minimum daily balance to avoid the $12 monthly fee. Savings accounts require a $100 minimum balance.'
    },
    {
      category: 'accounts',
      question: 'How can I view my account statements?',
      answer: 'You can view and download your statements through online banking or our mobile app. Statements are available for up to 7 years. You can also request paper statements to be mailed for a $3 monthly fee.'
    },
    {
      category: 'security',
      question: 'How is my account protected from fraud?',
      answer: 'We use advanced security measures including 256-bit encryption, multi-factor authentication, real-time fraud monitoring, and zero liability protection for unauthorized transactions. We also offer account alerts to notify you of suspicious activity.'
    },
    {
      category: 'security',
      question: 'What should I do if I suspect fraudulent activity?',
      answer: 'Contact us immediately at 1-800-123-4567 or through our secure messaging in online banking. We\'ll temporarily freeze your account, investigate the activity, and issue new cards if necessary. Report fraud within 2 business days for full protection.'
    },
    {
      category: 'security',
      question: 'How do I set up two-factor authentication?',
      answer: 'Log into online banking, go to Security Settings, and select "Two-Factor Authentication." You can choose to receive codes via SMS, email, or use an authenticator app. We recommend using an authenticator app for enhanced security.'
    },
    {
      category: 'mobile',
      question: 'Is the mobile app free to download and use?',
      answer: 'Yes, our mobile banking app is completely free to download and use. It\'s available on both iOS and Android devices. Standard data rates from your mobile carrier may apply.'
    },
    {
      category: 'mobile',
      question: 'Can I deposit checks using my phone?',
      answer: 'Yes, you can deposit checks up to $5,000 per day using our mobile check deposit feature. Simply take a photo of the front and back of your endorsed check. Funds are typically available the next business day.'
    },
    {
      category: 'mobile',
      question: 'What if I lose my phone with the banking app?',
      answer: 'Immediately contact us to disable mobile banking access. You can also log into online banking from a computer to disable mobile access. The app requires biometric or passcode authentication, providing additional security.'
    },
    {
      category: 'fees',
      question: 'What fees does FinStack charge?',
      answer: 'We believe in transparent pricing. Common fees include: overdraft protection ($35), out-of-network ATM usage ($2.50), wire transfers ($15 domestic, $50 international), and stop payment requests ($30). Many fees can be waived with qualifying account relationships.'
    },
    {
      category: 'fees',
      question: 'How can I avoid monthly maintenance fees?',
      answer: 'You can avoid monthly fees by maintaining minimum balances, setting up direct deposits of $500+ per month, or maintaining a combined balance of $10,000 across all FinStack accounts.'
    },
    {
      category: 'fees',
      question: 'Are there fees for using other banks\' ATMs?',
      answer: 'We charge $2.50 for out-of-network ATM usage, but we reimburse up to $10 per month in ATM fees for Premium account holders. We have over 40,000 fee-free ATMs nationwide in our network.'
    },
    {
      category: 'loans',
      question: 'What types of loans do you offer?',
      answer: 'We offer personal loans, auto loans, home mortgages, home equity loans and lines of credit, student loans, and business loans. Rates and terms vary based on creditworthiness and loan type.'
    },
    {
      category: 'loans',
      question: 'How do I apply for a mortgage?',
      answer: 'You can start your mortgage application online, over the phone, or at any branch. You\'ll need income documentation, employment verification, credit history, and information about the property. Pre-approval typically takes 1-3 business days.'
    },
    {
      category: 'loans',
      question: 'What credit score do I need for a personal loan?',
      answer: 'We consider applications from customers with credit scores of 600 and above. Higher credit scores typically qualify for better rates and terms. We also consider income, debt-to-income ratio, and banking history.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContactSupport = () => {
    toast.info('Support Access', 'Redirecting to live chat support...');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
          Find quick answers to common questions about FinStack services and features.
        </p>
      </div>

      {/* Search */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
        <CardContent className="p-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <div className="flex flex-wrap gap-3 justify-center">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center gap-2"
            >
              <Icon className="w-4 h-4" />
              {category.name}
            </Button>
          );
        })}
      </div>

      {/* FAQ List */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 dark:bg-slate-800/80 dark:border-slate-700/60">
        <CardContent className="p-6">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-8">
              <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No FAQs Found</h3>
              <p className="text-slate-600 dark:text-slate-300">
                Try adjusting your search terms or selecting a different category.
              </p>
            </div>
          ) : (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-slate-200 dark:border-slate-700 rounded-lg px-4">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-start gap-3">
                      <Badge variant="secondary" className="mt-1">
                        {categories.find(cat => cat.id === faq.category)?.name}
                      </Badge>
                      <span className="font-medium">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </CardContent>
      </Card>

      {/* Contact Support */}
      <Card className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border-slate-200/60 dark:border-slate-600/60">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Still Need Help?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto">
            Can't find the answer you're looking for? Our support team is here to help you 24/7.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleContactSupport}
              className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Live Chat
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => toast.info('Phone Support', 'Calling support...')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Support
            </Button>
          </div>
          <div className="mt-6 flex justify-center gap-8 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              24/7 Support
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Average Response: 2 mins
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}