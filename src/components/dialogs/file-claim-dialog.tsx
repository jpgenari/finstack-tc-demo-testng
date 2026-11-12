import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Car, Home, Heart, FileText, Upload, Calendar, Check, AlertCircle, Phone, Clock } from 'lucide-react';
import { useAlert, useToast } from '../ui/notification-system';

interface FileClaimDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  claimType?: 'Auto' | 'Home' | 'Life/Health';
}

const claimTypes = [
  {
    id: 'auto',
    name: 'Auto Claim',
    icon: Car,
    description: 'Vehicle accident, theft, or damage',
    urgency: 'Report within 24 hours',
    requiredDocs: ['Police report (if applicable)', 'Photos of damage', 'Other driver\'s information', 'Witness statements'],
    emergencyInfo: '1-800-AUTO-911',
  },
  {
    id: 'home',
    name: 'Home Claim',
    icon: Home,
    description: 'Property damage, theft, or liability',
    urgency: 'Report within 48 hours',
    requiredDocs: ['Photos of damage', 'Receipts/inventory', 'Repair estimates', 'Police report (if theft)'],
    emergencyInfo: '1-800-HOME-911',
  },
  {
    id: 'health',
    name: 'Life/Health Claim',
    icon: Heart,
    description: 'Medical expenses or life insurance claim',
    urgency: 'Report within 30 days',
    requiredDocs: ['Medical records', 'Bills/receipts', 'Doctor\'s statements', 'Certificate (if applicable)'],
    emergencyInfo: '1-800-HEALTH-1',
  },
];

export function FileClaimDialog({ open, onOpenChange, claimType }: FileClaimDialogProps) {
  const [selectedClaimType, setSelectedClaimType] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [incidentTime, setIncidentTime] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [policeReportFiled, setPoliceReportFiled] = useState('');
  const [policeReportNumber, setPoliceReportNumber] = useState('');
  const [injuryInvolved, setInjuryInvolved] = useState('');
  const [estimatedDamage, setEstimatedDamage] = useState('');
  const [contactInfo, setContactInfo] = useState({
    phone: '',
    email: '',
    preferredContact: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { showError, showSuccess } = useAlert();
  const toast = useToast();

  const selectedClaim = claimTypes.find(claim => claim.id === selectedClaimType);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClaimType || !incidentDate || !location || !description || !contactInfo.phone) {
      showError('Required Fields', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const claimNumber = `CL${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    
    showSuccess(
      'Claim Filed Successfully', 
      `Your ${selectedClaim?.name} has been filed successfully.\n\nClaim Number: ${claimNumber}\nReference ID: ${claimNumber}\n\nNext Steps:\n• You'll receive email confirmation within 15 minutes\n• An adjuster will contact you within 24-48 hours\n• Keep your claim number for all future correspondence\n\nFor urgent matters, call our 24/7 claims hotline.`
    );
    
    // Reset form
    setSelectedClaimType('');
    setIncidentDate('');
    setIncidentTime('');
    setLocation('');
    setDescription('');
    setPoliceReportFiled('');
    setPoliceReportNumber('');
    setInjuryInvolved('');
    setEstimatedDamage('');
    setContactInfo({ phone: '', email: '', preferredContact: '' });
    setUploadedFiles([]);
    setIsLoading(false);
    onOpenChange(false);
  };

  const handleFileUpload = () => {
    // Simulate file upload
    const fileName = `document_${Date.now()}.pdf`;
    setUploadedFiles(prev => [...prev, fileName]);
    toast.success('File Uploaded', `${fileName} uploaded successfully`);
  };

  const handleEmergencyCall = (number: string) => {
    toast.info(
      'Emergency Contact',
      `Calling ${number}\n\nFor immediate assistance with your claim, our emergency line is available 24/7. Please have your policy number ready.`,
      10000,
      {
        text: 'Call Now',
        action: () => window.open(`tel:${number.replace(/\D/g, '')}`, '_self')
      }
    );
  };

  useEffect(() => {
    if (open) {
      // Reset form when dialog opens
      setSelectedClaimType('');
      setIncidentDate('');
      setIncidentTime('');
      setLocation('');
      setDescription('');
      setPoliceReportFiled('');
      setPoliceReportNumber('');
      setInjuryInvolved('');
      setEstimatedDamage('');
      setContactInfo({ phone: '', email: '', preferredContact: '' });
      setUploadedFiles([]);
      
      // Pre-select claim type if provided
      if (claimType) {
        const typeMapping: { [key: string]: string } = {
          'Auto': 'auto',
          'Home': 'home',
          'Life/Health': 'health'
        };
        const mappedType = typeMapping[claimType];
        if (mappedType) {
          setSelectedClaimType(mappedType);
        }
      }
    }
  }, [open, claimType]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>File an Insurance Claim</DialogTitle>
          <DialogDescription>
            Report your incident and start the claims process. We're here to help you every step of the way.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="type" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="type">Type</TabsTrigger>
            <TabsTrigger value="incident">Incident</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit}>
            <TabsContent value="type" className="space-y-4">
              {/* Claim Type Selection */}
              <div className="grid gap-4">
                <Label>Select Claim Type</Label>
                <div className="grid gap-3">
                  {claimTypes.map((claim) => {
                    const Icon = claim.icon;
                    return (
                      <Card 
                        key={claim.id}
                        className={`cursor-pointer transition-all ${
                          selectedClaimType === claim.id 
                            ? 'ring-2 ring-primary border-primary' 
                            : 'hover:shadow-md'
                        }`}
                        onClick={() => setSelectedClaimType(claim.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Icon className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <h4 className="font-medium">{claim.name}</h4>
                                <p className="text-sm text-muted-foreground">{claim.description}</p>
                                <p className="text-xs text-orange-600 mt-1">{claim.urgency}</p>
                              </div>
                            </div>
                            {selectedClaimType === claim.id && (
                              <Check className="w-5 h-5 text-primary" />
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {selectedClaimType && (
                <Card className="bg-orange-50 border-orange-200 dark:bg-orange-950 dark:border-orange-800">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="font-medium text-orange-800 dark:text-orange-200">Emergency Assistance</span>
                    </div>
                    <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                      If this is an emergency or you need immediate assistance, call our 24/7 hotline:
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleEmergencyCall(selectedClaim?.emergencyInfo || '')}
                      className="w-full"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      {selectedClaim?.emergencyInfo}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="incident" className="space-y-4">
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="incident-date">Date of Incident *</Label>
                    <Input
                      id="incident-date"
                      type="date"
                      value={incidentDate}
                      onChange={(e) => setIncidentDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="incident-time">Time of Incident</Label>
                    <Input
                      id="incident-time"
                      type="time"
                      value={incidentTime}
                      onChange={(e) => setIncidentTime(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="location">Location of Incident *</Label>
                  <Input
                    id="location"
                    placeholder="Street address, city, state"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Description of Incident *</Label>
                  <Textarea
                    id="description"
                    placeholder="Please provide a detailed description of what happened..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    required
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="details" className="space-y-4">
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="police-report">Was Police Report Filed?</Label>
                    <Select value={policeReportFiled} onValueChange={setPoliceReportFiled}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                        <SelectItem value="unknown">Unknown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {policeReportFiled === 'yes' && (
                    <div className="grid gap-2">
                      <Label htmlFor="police-report-number">Police Report Number</Label>
                      <Input
                        id="police-report-number"
                        placeholder="Report number"
                        value={policeReportNumber}
                        onChange={(e) => setPoliceReportNumber(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="injury-involved">Any Injuries Involved?</Label>
                    <Select value={injuryInvolved} onValueChange={setInjuryInvolved}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                        <SelectItem value="unknown">Unknown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="estimated-damage">Estimated Damage/Loss Amount</Label>
                    <Input
                      id="estimated-damage"
                      type="number"
                      placeholder="Enter amount in USD"
                      value={estimatedDamage}
                      onChange={(e) => setEstimatedDamage(e.target.value)}
                    />
                  </div>
                </div>

                {/* Document Upload Section */}
                <div className="grid gap-4">
                  <Label>Upload Documents</Label>
                  <Card className="border-dashed border-2 border-muted-foreground/25">
                    <CardContent className="p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-4">
                        Upload photos, documents, and supporting materials
                      </p>
                      <Button type="button" variant="outline" onClick={handleFileUpload}>
                        <Upload className="w-4 h-4 mr-2" />
                        Choose Files
                      </Button>
                    </CardContent>
                  </Card>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2">
                      <Label>Uploaded Files ({uploadedFiles.length})</Label>
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{file}</span>
                          <Check className="w-4 h-4 text-green-500 ml-auto" />
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedClaim && (
                    <Card className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span className="font-medium text-blue-800 dark:text-blue-200">Required Documents</span>
                        </div>
                        <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                          {selectedClaim.requiredDocs.map((doc, index) => (
                            <li key={index}>• {doc}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contact" className="space-y-4">
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="contact-phone">Phone Number *</Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contact-email">Email Address</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="preferred-contact">Preferred Contact Method</Label>
                  <Select value={contactInfo.preferredContact} onValueChange={(value) => setContactInfo(prev => ({ ...prev, preferredContact: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="How should we contact you?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phone">Phone Call</SelectItem>
                      <SelectItem value="text">Text Message</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="mail">Postal Mail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-800 dark:text-green-200">What Happens Next</span>
                    </div>
                    <div className="text-sm text-green-700 dark:text-green-300 space-y-1">
                      <p>1. Immediate email confirmation with claim number</p>
                      <p>2. Claims adjuster assigned within 24 hours</p>
                      <p>3. Initial contact from adjuster within 48 hours</p>
                      <p>4. Site inspection scheduled (if needed)</p>
                      <p>5. Settlement processed upon approval</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Save as Draft
              </Button>
              <Button type="submit" disabled={isLoading || !selectedClaimType}>
                {isLoading ? (
                  <>Filing Claim...</>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    File Claim
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}