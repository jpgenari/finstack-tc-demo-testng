import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Shield, Car, Home, Heart, Check, Calculator } from 'lucide-react';
import { useAlert } from '../ui/notification-system';

interface InsuranceQuoteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProduct?: any;
}

const insuranceTypes = [
  {
    id: 'auto',
    name: 'Auto Insurance',
    icon: Car,
    description: 'Protect your vehicle and driving',
    coverage: ['Liability', 'Collision', 'Comprehensive', 'Uninsured Motorist'],
    estimatedPrice: '$120-$250/month',
  },
  {
    id: 'home',
    name: 'Home Insurance',
    icon: Home,
    description: 'Protect your home and belongings',
    coverage: ['Dwelling', 'Personal Property', 'Liability', 'Medical Payments'],
    estimatedPrice: '$100-$300/month',
  },
  {
    id: 'health',
    name: 'Health Insurance',
    icon: Heart,
    description: 'Comprehensive health coverage',
    coverage: ['Medical', 'Prescription', 'Dental', 'Vision'],
    estimatedPrice: '$200-$600/month',
  },
  {
    id: 'life',
    name: 'Life Insurance',
    icon: Shield,
    description: 'Financial protection for your family',
    coverage: ['Term Life', 'Whole Life', 'Accidental Death', 'Disability'],
    estimatedPrice: '$30-$150/month',
  },
];

export function InsuranceQuoteDialog({ open, onOpenChange, selectedProduct }: InsuranceQuoteDialogProps) {
  const [selectedInsurance, setSelectedInsurance] = useState('');
  const [coverageAmount, setCoverageAmount] = useState('');
  const [personalInfo, setPersonalInfo] = useState({
    age: '',
    zipCode: '',
    maritalStatus: '',
    smokingStatus: '',
  });
  const [vehicleInfo, setVehicleInfo] = useState({
    year: '',
    make: '',
    model: '',
    mileage: '',
  });
  const [homeInfo, setHomeInfo] = useState({
    homeValue: '',
    yearBuilt: '',
    homeType: '',
    securitySystem: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { showError, showSuccess } = useAlert();

  useEffect(() => {
    if (open) {
      // Reset form when dialog opens
      setSelectedInsurance('');
      setCoverageAmount('');
      setPersonalInfo({ age: '', zipCode: '', maritalStatus: '', smokingStatus: '' });
      setVehicleInfo({ year: '', make: '', model: '', mileage: '' });
      setHomeInfo({ homeValue: '', yearBuilt: '', homeType: '', securitySystem: '' });
      
      // Pre-select insurance type if selectedProduct is provided
      if (selectedProduct) {
        // Map product names to insurance type IDs
        const productToInsuranceTypeMap: { [key: string]: string } = {
          'Term Life Insurance': 'life',
          'Whole Life Insurance': 'life',
          'Auto Insurance': 'auto', 
          'Homeowners Insurance': 'home',
          'Disability Insurance': 'life',
          'Health Insurance': 'health'
        };
        
        const insuranceTypeId = productToInsuranceTypeMap[selectedProduct.name];
        if (insuranceTypeId) {
          setSelectedInsurance(insuranceTypeId);
        }
      }
    }
  }, [open, selectedProduct]);

  const selectedType = insuranceTypes.find(type => type.id === selectedInsurance);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInsurance || !coverageAmount || !personalInfo.age || !personalInfo.zipCode) {
      showError('Missing Fields', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    showSuccess('Quote Request Submitted', 'Insurance quote request submitted! We\'ll email you a detailed quote within 24 hours.');
    
    // Reset form
    setSelectedInsurance('');
    setCoverageAmount('');
    setPersonalInfo({ age: '', zipCode: '', maritalStatus: '', smokingStatus: '' });
    setVehicleInfo({ year: '', make: '', model: '', mileage: '' });
    setHomeInfo({ homeValue: '', yearBuilt: '', homeType: '', securitySystem: '' });
    setIsLoading(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Get Insurance Quote</DialogTitle>
          <DialogDescription>
            Get a personalized insurance quote in minutes.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 py-4">
            {/* Insurance Type Selection */}
            <div className="grid gap-4">
              <Label>Choose Insurance Type</Label>
              <div className="grid gap-3">
                {insuranceTypes.map((insuranceType) => {
                  const Icon = insuranceType.icon;
                  return (
                    <Card 
                      key={insuranceType.id}
                      className={`cursor-pointer transition-all ${
                        selectedInsurance === insuranceType.id 
                          ? 'ring-2 ring-primary border-primary' 
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedInsurance(insuranceType.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{insuranceType.name}</CardTitle>
                              <CardDescription>{insuranceType.description}</CardDescription>
                            </div>
                          </div>
                          {selectedInsurance === insuranceType.id && (
                            <Check className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {insuranceType.coverage.map((coverage, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {coverage}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Estimated Price:</span>
                          <span className="font-medium">{insuranceType.estimatedPrice}</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {selectedInsurance && (
              <>
                {/* Personal Information */}
                <div className="grid gap-4">
                  <Label>Personal Information</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        placeholder="Your age"
                        value={personalInfo.age}
                        onChange={(e) => setPersonalInfo(prev => ({ ...prev, age: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="zip-code">ZIP Code *</Label>
                      <Input
                        id="zip-code"
                        placeholder="12345"
                        value={personalInfo.zipCode}
                        onChange={(e) => setPersonalInfo(prev => ({ ...prev, zipCode: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="marital-status">Marital Status</Label>
                      <Select value={personalInfo.maritalStatus} onValueChange={(value) => setPersonalInfo(prev => ({ ...prev, maritalStatus: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="single">Single</SelectItem>
                          <SelectItem value="married">Married</SelectItem>
                          <SelectItem value="divorced">Divorced</SelectItem>
                          <SelectItem value="widowed">Widowed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {(selectedInsurance === 'health' || selectedInsurance === 'life') && (
                      <div className="grid gap-2">
                        <Label htmlFor="smoking-status">Smoking Status</Label>
                        <Select value={personalInfo.smokingStatus} onValueChange={(value) => setPersonalInfo(prev => ({ ...prev, smokingStatus: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="never">Never smoked</SelectItem>
                            <SelectItem value="former">Former smoker</SelectItem>
                            <SelectItem value="current">Current smoker</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                </div>

                {/* Coverage Amount */}
                <div className="grid gap-2">
                  <Label htmlFor="coverage-amount">
                    {selectedInsurance === 'auto' && 'Coverage Limit'}
                    {selectedInsurance === 'home' && 'Home Value'}
                    {selectedInsurance === 'health' && 'Deductible Preference'}
                    {selectedInsurance === 'life' && 'Coverage Amount'}
                  </Label>
                  <Select value={coverageAmount} onValueChange={setCoverageAmount}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select coverage" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedInsurance === 'auto' && (
                        <>
                          <SelectItem value="100k">$100,000</SelectItem>
                          <SelectItem value="250k">$250,000</SelectItem>
                          <SelectItem value="500k">$500,000</SelectItem>
                          <SelectItem value="1m">$1,000,000</SelectItem>
                        </>
                      )}
                      {selectedInsurance === 'home' && (
                        <>
                          <SelectItem value="200k">$200,000</SelectItem>
                          <SelectItem value="400k">$400,000</SelectItem>
                          <SelectItem value="600k">$600,000</SelectItem>
                          <SelectItem value="800k">$800,000+</SelectItem>
                        </>
                      )}
                      {selectedInsurance === 'health' && (
                        <>
                          <SelectItem value="low">Low ($500-$1,000)</SelectItem>
                          <SelectItem value="medium">Medium ($1,000-$3,000)</SelectItem>
                          <SelectItem value="high">High ($3,000-$5,000)</SelectItem>
                        </>
                      )}
                      {selectedInsurance === 'life' && (
                        <>
                          <SelectItem value="250k">$250,000</SelectItem>
                          <SelectItem value="500k">$500,000</SelectItem>
                          <SelectItem value="1m">$1,000,000</SelectItem>
                          <SelectItem value="2m">$2,000,000+</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Vehicle Information for Auto Insurance */}
                {selectedInsurance === 'auto' && (
                  <div className="grid gap-4">
                    <Label>Vehicle Information</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="vehicle-year">Year</Label>
                        <Input
                          id="vehicle-year"
                          type="number"
                          placeholder="2020"
                          value={vehicleInfo.year}
                          onChange={(e) => setVehicleInfo(prev => ({ ...prev, year: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="vehicle-make">Make</Label>
                        <Input
                          id="vehicle-make"
                          placeholder="Toyota"
                          value={vehicleInfo.make}
                          onChange={(e) => setVehicleInfo(prev => ({ ...prev, make: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="vehicle-model">Model</Label>
                        <Input
                          id="vehicle-model"
                          placeholder="Camry"
                          value={vehicleInfo.model}
                          onChange={(e) => setVehicleInfo(prev => ({ ...prev, model: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="vehicle-mileage">Annual Mileage</Label>
                        <Select value={vehicleInfo.mileage} onValueChange={(value) => setVehicleInfo(prev => ({ ...prev, mileage: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select mileage" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Less than 7,500</SelectItem>
                            <SelectItem value="medium">7,500 - 15,000</SelectItem>
                            <SelectItem value="high">15,000 - 25,000</SelectItem>
                            <SelectItem value="very-high">More than 25,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Home Information for Home Insurance */}
                {selectedInsurance === 'home' && (
                  <div className="grid gap-4">
                    <Label>Home Information</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="home-value">Home Value</Label>
                        <Input
                          id="home-value"
                          type="number"
                          placeholder="400000"
                          value={homeInfo.homeValue}
                          onChange={(e) => setHomeInfo(prev => ({ ...prev, homeValue: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="year-built">Year Built</Label>
                        <Input
                          id="year-built"
                          type="number"
                          placeholder="2000"
                          value={homeInfo.yearBuilt}
                          onChange={(e) => setHomeInfo(prev => ({ ...prev, yearBuilt: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="home-type">Home Type</Label>
                        <Select value={homeInfo.homeType} onValueChange={(value) => setHomeInfo(prev => ({ ...prev, homeType: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="single-family">Single Family</SelectItem>
                            <SelectItem value="condo">Condominium</SelectItem>
                            <SelectItem value="townhouse">Townhouse</SelectItem>
                            <SelectItem value="mobile">Mobile Home</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="security-system">Security System</Label>
                        <Select value={homeInfo.securitySystem} onValueChange={(value) => setHomeInfo(prev => ({ ...prev, securitySystem: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="basic">Basic Alarm</SelectItem>
                            <SelectItem value="monitored">Monitored System</SelectItem>
                            <SelectItem value="smart">Smart Home Security</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calculator className="w-4 h-4 text-primary" />
                      <span className="font-medium">Quote Benefits</span>
                    </div>
                    <div className="text-sm space-y-1">
                      <p>• Instant online quotes available 24/7</p>
                      <p>• Compare multiple coverage options</p>
                      <p>• No obligation to purchase</p>
                      <p>• Expert support available</p>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !selectedInsurance}>
              {isLoading ? (
                <>Getting Quote...</>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Get Quote
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}