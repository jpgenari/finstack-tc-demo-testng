import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { 
  FileText, 
  Shield, 
  Eye, 
  Cookie, 
  Download,
  Calendar,
  Scale,
  Info,
  CheckCircle,
  ExternalLink,
  Phone,
  Mail,
  Clock,
  Building2,
  Users,
  AlertCircle,
  Globe,
  Lock
} from 'lucide-react';
import { useToast } from '../ui/notification-system';

export function Legal() {
  const [selectedPolicy, setSelectedPolicy] = useState('privacy');
  const toast = useToast();

  const policies = [
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: Eye,
      lastUpdated: 'December 1, 2024',
      category: 'Privacy & Data',
      summary: 'How we collect, use, and protect your personal information'
    },
    {
      id: 'terms',
      title: 'Terms of Service',
      icon: FileText,
      lastUpdated: 'November 15, 2024',
      category: 'Legal Terms',
      summary: 'Terms and conditions for using FinStack services'
    },
    {
      id: 'security',
      title: 'Security Policy',
      icon: Shield,
      lastUpdated: 'October 30, 2024',
      category: 'Security',
      summary: 'Our comprehensive approach to protecting your accounts'
    },
    {
      id: 'cookies',
      title: 'Cookie Policy',
      icon: Cookie,
      lastUpdated: 'October 30, 2024',
      category: 'Privacy & Data',
      summary: 'How we use cookies and tracking technologies'
    },
    {
      id: 'compliance',
      title: 'Compliance & Regulations',
      icon: Scale,
      lastUpdated: 'September 20, 2024',
      category: 'Regulatory',
      summary: 'Banking regulations and compliance standards we follow'
    },
    {
      id: 'accessibility',
      title: 'Accessibility Statement',
      icon: Info,
      lastUpdated: 'August 15, 2024',
      category: 'Accessibility',
      summary: 'Our commitment to digital accessibility for all users'
    }
  ];

  const getPolicyContent = (policyId: string) => {
    switch (policyId) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          effective: 'December 1, 2024',
          content: `
**Information We Collect**
We collect information you provide directly to us, such as when you create an account, make a transaction, or contact us. This includes personal information like your name, email address, phone number, Social Security number, and financial information. We also automatically collect certain information when you use our services, including device information, usage data, and location information.

**How We Use Your Information**
We use your information to provide and improve our services, process transactions, communicate with you, comply with legal obligations, and protect against fraud. We may also use your information for marketing purposes, but you can opt out at any time. We never sell your personal information to third parties.

**Information Sharing**
We may share your information with service providers who help us operate our business, with other financial institutions for transaction processing, with regulatory authorities as required by law, and with your consent. We maintain strict confidentiality agreements with all service providers.

**Data Security**
We implement robust security measures to protect your information, including encryption, secure servers, and regular security audits. We use industry-standard security protocols and are continuously updating our security measures to protect against emerging threats.

**Your Rights**
You have the right to access, update, or delete your personal information. You can also opt out of marketing communications and request restrictions on processing. If you have questions about your privacy rights, please contact our Privacy Office.

**International Transfers**
If you are located outside the United States, please note that we may transfer your information to the United States and other countries where our service providers are located. We ensure appropriate safeguards are in place for such transfers.

**Contact Information**
For privacy-related questions, contact our Data Protection Officer at privacy@finstack.com or call 1-800-BSTACK-1 ext. 3000.
          `
        };
      case 'terms':
        return {
          title: 'Terms of Service',
          effective: 'November 15, 2024',
          content: `
**Acceptance of Terms**
By accessing or using FinStack services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.

**Account Requirements**
To use our services, you must be at least 18 years old, provide accurate and complete information, and maintain the security of your account credentials. You are responsible for all activities that occur under your account.

**Prohibited Uses**
You may not use our services for any unlawful purpose, to transmit harmful software, to interfere with service operation, or to violate any applicable laws or regulations. We reserve the right to terminate accounts that violate these terms.

**Service Availability**
We strive to maintain service availability but cannot guarantee uninterrupted access. We may temporarily suspend services for maintenance, updates, or other operational reasons. We are not liable for any inconvenience caused by service interruptions.

**Limitation of Liability**
FinStack's liability is limited to the maximum extent permitted by law. We are not liable for indirect, incidental, or consequential damages arising from your use of our services.

**Modification of Terms**
We reserve the right to modify these terms at any time. We will notify you of material changes via email or through our platform. Continued use of our services constitutes acceptance of modified terms.

**Governing Law**
These terms are governed by the laws of the State of New York, without regard to conflict of law principles.
          `
        };
      case 'security':
        return {
          title: 'Security Policy',
          effective: 'October 30, 2024',
          content: `
**Data Protection**
We employ multiple layers of security to protect your data, including 256-bit SSL encryption, secure data centers, and regular security assessments. All sensitive data is encrypted both in transit and at rest.

**Authentication**
We use multi-factor authentication to verify your identity and protect your account. This includes something you know (password), something you have (mobile device), and something you are (biometric data where available).

**Fraud Prevention**
Our advanced fraud detection systems monitor transactions 24/7 for suspicious activity. We use machine learning algorithms to identify potential fraud patterns and protect your accounts from unauthorized access.

**Incident Response**
In the event of a security incident, we have established procedures to quickly identify, contain, and resolve the issue. We will notify affected customers and regulatory authorities as required by law.

**Employee Access**
Access to customer data is strictly limited to authorized employees who need it to perform their job functions. All employees undergo background checks and regular security training.

**Third-Party Security**
We carefully vet all third-party service providers and require them to maintain security standards that meet or exceed our own requirements.

**Security Monitoring**
We continuously monitor our systems for potential threats and vulnerabilities, conducting regular penetration testing and security audits.
          `
        };
      case 'cookies':
        return {
          title: 'Cookie Policy',
          effective: 'October 30, 2024',
          content: `
**What Are Cookies**
Cookies are small text files stored on your device when you visit our website. They help us remember your preferences, improve site functionality, and provide personalized experiences.

**Types of Cookies We Use**
We use essential cookies for site functionality, performance cookies to analyze site usage, functional cookies to remember your preferences, and marketing cookies to provide relevant advertisements.

**Managing Cookies**
You can control cookie settings through your browser preferences. However, disabling certain cookies may affect site functionality and your user experience.

**Third-Party Cookies**
We may allow trusted third-party services to place cookies on our site for analytics and marketing purposes. These third parties have their own privacy policies governing their use of cookies.

**Cookie Retention**
Most cookies are automatically deleted when you close your browser, while others may persist for longer periods to remember your preferences.

**Updates to Cookie Policy**
We may update this policy periodically to reflect changes in our practices or legal requirements.
          `
        };
      case 'compliance':
        return {
          title: 'Compliance & Regulations',
          effective: 'September 20, 2024',
          content: `
**Regulatory Framework**
FinStack operates under the supervision of federal and state banking regulators, including the Federal Reserve, FDIC, and OCC. We comply with all applicable banking laws and regulations.

**Consumer Protection**
We adhere to consumer protection laws including the Fair Credit Reporting Act, Equal Credit Opportunity Act, and Truth in Lending Act. Your rights under these laws are protected.

**Anti-Money Laundering**
We have robust anti-money laundering (AML) and Know Your Customer (KYC) programs to prevent financial crimes and comply with the Bank Secrecy Act and USA PATRIOT Act.

**Data Protection Compliance**
We comply with applicable data protection regulations including GDPR for European customers and CCPA for California residents. We respect your privacy rights under these laws.

**Fair Lending Practices**
We are committed to fair lending and equal housing opportunities, complying with the Fair Housing Act and Equal Credit Opportunity Act.

**Regulatory Reporting**
We maintain comprehensive records and provide regular reports to regulatory authorities as required by banking regulations.
          `
        };
      case 'accessibility':
        return {
          title: 'Accessibility Statement',
          effective: 'August 15, 2024',
          content: `
**Our Commitment**
FinStack is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards.

**Standards Compliance**
Our website and mobile applications are designed to comply with WCAG 2.1 Level AA standards. We regularly audit our digital properties to ensure accessibility compliance.

**Accessibility Features**
Our services include features such as keyboard navigation, screen reader compatibility, high contrast modes, and adjustable text sizes to accommodate various accessibility needs.

**Feedback and Support**
If you encounter accessibility barriers or need assistance, please contact our accessibility team. We welcome feedback and are committed to improving accessibility for all users.

**Ongoing Improvements**
We continuously work to enhance accessibility across all our digital platforms and services.

**Contact for Accessibility**
For accessibility-related inquiries, contact us at accessibility@finstack.com or call 1-800-BSTACK-1 ext. 4000.
          `
        };
      default:
        return { title: '', content: '', effective: '' };
    }
  };

  const currentPolicy = getPolicyContent(selectedPolicy);
  const selectedPolicyData = policies.find(p => p.id === selectedPolicy);

  const handleFDICInfo = () => {
    toast.info(
      'FDIC Insurance Information',
      'FinStack is a Member FDIC, ensuring your deposits are protected up to $250,000 per depositor. Coverage includes checking, savings, money market, and CDs. For more information: www.fdic.gov or call 1-877-ASK-FDIC'
    );
  };

  const handleEqualHousing = () => {
    toast.info(
      'Equal Housing Lender',
      'FinStack is committed to fair and equal lending practices in compliance with ECOA and Fair Housing Act. Contact our Fair Lending Officer at fairlending@finstack.com'
    );
  };

  const handleMemberFDIC = () => {
    toast.info(
      'Member FDIC Benefits',
      'As a Member FDIC institution (Certificate #33489), FinStack provides automatic deposit insurance coverage up to $250,000 per depositor. Established 1999, Total Assets: $125 Billion.'
    );
  };

  const handleContactLegal = () => {
    toast.info(
      'Contact Legal Department',
      'Email: legal@finstack.com | Phone: 1-800-BSTACK-1 ext. 5500 | Office Hours: Monday-Friday 9AM-6PM EST. We respond to policy questions within 1 business day.'
    );
  };

  const handleDownloadPDF = () => {
    toast.success(
      'Download Started',
      `Downloading ${currentPolicy.title} as PDF. The file will be saved to your downloads folder.`
    );
  };

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="text-center space-y-4 pb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
            <Scale className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        <h1 className="text-3xl font-bold">Legal & Policies</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Important legal information and policies governing your use of FinStack services. 
          We're committed to transparency and protecting your rights.
        </p>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Building2 className="w-4 h-4" />
            <span>FDIC Insured</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4" />
            <span>Bank Grade Security</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>Equal Housing Lender</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        {/* Enhanced Policy Navigation */}
        <div className="xl:col-span-2">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Policy Documents
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Select a document to view its contents
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {policies.map((policy) => {
                const Icon = policy.icon;
                const isSelected = selectedPolicy === policy.id;
                return (
                  <div
                    key={policy.id}
                    className={`relative overflow-hidden rounded-lg border transition-all duration-200 ${
                      isSelected 
                        ? 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30' 
                        : 'border-border hover:border-blue-200 hover:bg-blue-50/50 dark:hover:border-blue-800 dark:hover:bg-blue-950/20'
                    }`}
                  >
                    <Button
                      variant="ghost"
                      onClick={() => setSelectedPolicy(policy.id)}
                      className="w-full h-auto p-4 justify-start text-left"
                    >
                      <div className="flex items-start gap-3 w-full">
                        <div className={`p-2 rounded-lg ${
                          isSelected 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{policy.title}</span>
                            {isSelected && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">
                            {policy.summary}
                          </p>
                          <div className="flex items-center gap-2 text-xs">
                            <Badge variant="outline" className="text-xs">
                              {policy.category}
                            </Badge>
                            <span className="text-muted-foreground">
                              Updated {policy.lastUpdated}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Policy Content */}
        <div className="xl:col-span-3">
          <Card>
            <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-slate-50 dark:from-blue-950/30 dark:to-slate-950/30">
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <CardTitle className="text-2xl">{currentPolicy.title}</CardTitle>
                  {selectedPolicyData && (
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Effective: {currentPolicy.effective}</span>
                      </div>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Current Version
                      </Badge>
                      <Badge variant="outline">
                        {selectedPolicyData.category}
                      </Badge>
                    </div>
                  )}
                </div>
                <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:text-slate-900 dark:prose-headings:text-slate-100">
                {currentPolicy.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <h3 key={index} className="text-lg font-semibold mt-8 mb-4 text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                        {paragraph.replace(/\*\*/g, '')}
                      </h3>
                    );
                  }
                  return paragraph.trim() && (
                    <p key={index} className="mb-4 leading-relaxed text-slate-700 dark:text-slate-300">
                      {paragraph}
                    </p>
                  );
                })}
                
                <Separator className="my-8" />
                
                <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-6 mt-8">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-600" />
                    Need Help Understanding This Policy?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our legal team is available to answer questions about this policy and help clarify any terms.
                  </p>
                  <Button size="sm" onClick={handleContactLegal}>
                    <Phone className="w-4 h-4 mr-2" />
                    Contact Legal Team
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enhanced Legal Protections */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Legal Protections & Certifications
          </CardTitle>
          <p className="text-muted-foreground">
            Your deposits and financial activities are protected by federal regulations and industry standards.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/30 hover:shadow-lg transition-shadow cursor-pointer" onClick={handleFDICInfo}>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">FDIC Insurance</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Up to $250,000 coverage per depositor
                </p>
                <Badge variant="outline" className="text-green-700 border-green-300">
                  Federally Insured
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30 hover:shadow-lg transition-shadow cursor-pointer" onClick={handleEqualHousing}>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Equal Housing Lender</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Fair lending practices for all customers
                </p>
                <Badge variant="outline" className="text-blue-700 border-blue-300">
                  EHL Certified
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-purple-200 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/30 hover:shadow-lg transition-shadow cursor-pointer" onClick={handleMemberFDIC}>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Member FDIC</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Certificate #33489 • Est. 1999
                </p>
                <Badge variant="outline" className="text-purple-700 border-purple-300">
                  Member Bank
                </Badge>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Contact Section */}
      <Card className="bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950/30 border-slate-200 dark:border-slate-800">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto">
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Questions About Our Policies?</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Our experienced legal team is here to help clarify any questions about our policies, 
                terms, or your rights as a customer.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleContactLegal} size="lg">
                <Phone className="w-4 h-4 mr-2" />
                Contact Legal Department
              </Button>
              <Button variant="outline" size="lg">
                <Mail className="w-4 h-4 mr-2" />
                Email Legal Team
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Mon-Fri 9AM-6PM EST</span>
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                <span>Available in English & Spanish</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}