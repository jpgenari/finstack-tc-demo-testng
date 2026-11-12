import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { PasscodeInput } from '../ui/passcode-input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Smartphone, 
  Mail, 
  Lock, 
  Eye,
  Download,
  Trash2,
  AlertTriangle,
  Globe,
  DollarSign,
  Fingerprint,
  Scan,
  Key,
  Check,
  X,
  Settings as SettingsIcon
} from 'lucide-react';
import { useState } from 'react';
import { useAppContext } from '../../App';
import { useAlert, useToast } from '../ui/notification-system';

export function Settings() {
  const { language, setLanguage, currency, setCurrency } = useAppContext();
  const alert = useAlert();
  const toast = useToast();
  
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    marketing: false,
    security: true,
    statements: true,
  });

  const [privacy, setPrivacy] = useState({
    twoFactor: true,
    biometric: false,
    passcode: true,
    faceId: false,
    touchId: true,
    sessionTimeout: '30',
    loginAlerts: true,
  });

  const [passcodeSetup, setPasscodeSetup] = useState({
    current: '',
    new: '',
    confirm: '',
    step: 'current' as 'current' | 'new' | 'confirm' | 'success'
  });

  const [biometricSetup, setBiometricSetup] = useState({
    enrolling: false,
    enrolled: {
      fingerprint: true,
      faceId: false
    }
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: string, value: boolean | string) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  const handlePasscodeSetup = (step: string, code: string) => {
    if (step === 'current' && code === '123456') {
      setPasscodeSetup(prev => ({ ...prev, step: 'new', current: code }));
    } else if (step === 'new' && code.length === 6) {
      setPasscodeSetup(prev => ({ ...prev, step: 'confirm', new: code }));
    } else if (step === 'confirm' && code === passcodeSetup.new) {
      setPasscodeSetup(prev => ({ ...prev, step: 'success', confirm: code }));
      setTimeout(() => {
        setPasscodeSetup({ current: '', new: '', confirm: '', step: 'current' });
      }, 2000);
    }
  };

  const handleBiometricEnroll = async (type: 'fingerprint' | 'faceId') => {
    setBiometricSetup(prev => ({ ...prev, enrolling: true }));
    
    // Simulate enrollment process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setBiometricSetup(prev => ({
      ...prev,
      enrolling: false,
      enrolled: { ...prev.enrolled, [type]: true }
    }));
    
    handlePrivacyChange(type === 'fingerprint' ? 'touchId' : 'faceId', true);
  };

  // Handler functions for all buttons
  const handleSaveProfile = () => {
    toast.success('Profile Updated', 'Your personal information has been saved successfully.');
  };

  const handleCompleteIdentityVerification = () => {
    alert.showInfo(
      'Identity Verification',
      'You will be redirected to our secure identity verification partner. Please have your government-issued ID ready. The process typically takes 2-3 minutes and verification results are usually available within 24 hours.'
    );
  };

  const handleSaveNotifications = () => {
    toast.success('Settings Saved', 'Your notification preferences have been updated successfully.');
  };

  const handleUpdatePassword = () => {
    const currentPassword = (document.getElementById('current-password') as HTMLInputElement)?.value;
    const newPassword = (document.getElementById('new-password') as HTMLInputElement)?.value;
    const confirmPassword = (document.getElementById('confirm-password') as HTMLInputElement)?.value;

    if (!currentPassword || !newPassword || !confirmPassword) {
      alert.showError('Missing Information', 'Please fill in all password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert.showError('Password Mismatch', 'New password and confirmation do not match.');
      return;
    }

    if (newPassword.length < 8) {
      alert.showError('Weak Password', 'Password must be at least 8 characters long.');
      return;
    }

    toast.success('Password Updated', 'Your password has been changed successfully. You will need to log in again on other devices.');
  };

  const handleEndSession = (sessionName: string) => {
    alert.showConfirm(
      'End Session',
      `Are you sure you want to end the ${sessionName} session? This will log out that device.`,
      () => {
        toast.success('Session Ended', `The ${sessionName} session has been terminated.`);
      }
    );
  };

  const handleEndAllSessions = () => {
    alert.showConfirm(
      'End All Sessions',
      'Are you sure you want to end all other sessions? This will log out all devices except this one.',
      () => {
        toast.success('All Sessions Ended', 'All other sessions have been terminated. You remain logged in on this device.');
      }
    );
  };

  const handleDownloadData = () => {
    toast.info('Data Export', 'Your data export has been initiated. You will receive an email with download instructions within 24 hours.');
  };

  const handlePrivacySettings = () => {
    alert.showInfo(
      'Privacy Settings',
      'Advanced privacy controls are available in our Privacy Center. You can manage data sharing, marketing preferences, and third-party integrations.'
    );
  };

  const handleDeactivateAccount = () => {
    alert.showConfirm(
      'Deactivate Account',
      'Temporarily deactivating your account will hide your profile and restrict access to most features. You can reactivate anytime by logging in. Are you sure?',
      () => {
        toast.info('Account Deactivated', 'Your account has been temporarily deactivated. Contact support to reactivate.');
      }
    );
  };

  const handleDeleteAccount = () => {
    alert.showConfirm(
      'Delete Account Permanently',
      'This action cannot be undone. All your data, transaction history, and account information will be permanently deleted. Type "DELETE" to confirm.',
      () => {
        alert.showError(
          'Account Deletion',
          'Account deletion has been initiated. You will receive an email with final confirmation steps. This process can be cancelled within 7 days by contacting support.'
        );
      }
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and security settings</p>
      </div>

      <Tabs defaultValue="notifications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="privacy">Privacy & Data</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Choose how you want to receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive updates via email</p>
                  </div>
                  <Switch 
                    checked={notifications.email}
                    onCheckedChange={(checked) => handleNotificationChange('email', checked)}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive alerts via text message</p>
                  </div>
                  <Switch 
                    checked={notifications.sms}
                    onCheckedChange={(checked) => handleNotificationChange('sms', checked)}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Mobile app notifications</p>
                  </div>
                  <Switch 
                    checked={notifications.push}
                    onCheckedChange={(checked) => handleNotificationChange('push', checked)}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Marketing Communications</p>
                    <p className="text-sm text-muted-foreground">Product updates and promotions</p>
                  </div>
                  <Switch 
                    checked={notifications.marketing}
                    onCheckedChange={(checked) => handleNotificationChange('marketing', checked)}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Security Alerts</p>
                    <p className="text-sm text-muted-foreground">Login attempts and security events</p>
                  </div>
                  <Switch 
                    checked={notifications.security}
                    onCheckedChange={(checked) => handleNotificationChange('security', checked)}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Monthly Statements</p>
                    <p className="text-sm text-muted-foreground">Account statements and summaries</p>
                  </div>
                  <Switch 
                    checked={notifications.statements}
                    onCheckedChange={(checked) => handleNotificationChange('statements', checked)}
                  />
                </div>
              </div>
              
              <Button onClick={handleSaveNotifications}>Save Notification Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          {/* Password & Authentication */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Password & Authentication
              </CardTitle>
              <CardDescription>Manage your login credentials and security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
              
              <Button onClick={handleUpdatePassword}>Update Password</Button>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Settings
              </CardTitle>
              <CardDescription>Additional security measures for your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch 
                  checked={privacy.twoFactor}
                  onCheckedChange={(checked) => handlePrivacyChange('twoFactor', checked)}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Session Timeout</p>
                  <p className="text-sm text-muted-foreground">Auto-logout after inactivity</p>
                </div>
                <Select 
                  value={privacy.sessionTimeout} 
                  onValueChange={(value) => handlePrivacyChange('sessionTimeout', value)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Login Alerts</p>
                  <p className="text-sm text-muted-foreground">Notify me of new device logins</p>
                </div>
                <Switch 
                  checked={privacy.loginAlerts}
                  onCheckedChange={(checked) => handlePrivacyChange('loginAlerts', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Passcode Authentication */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                Passcode Authentication
              </CardTitle>
              <CardDescription>Set up and manage your 6-digit passcode for quick access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Enable Passcode Login</p>
                  <p className="text-sm text-muted-foreground">Allow signing in with a 6-digit passcode</p>
                </div>
                <Switch 
                  checked={privacy.passcode}
                  onCheckedChange={(checked) => handlePrivacyChange('passcode', checked)}
                />
              </div>
              
              {privacy.passcode && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Current Passcode</p>
                        <p className="text-sm text-muted-foreground">Last updated 2 weeks ago</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        <Check className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    </div>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full">Change Passcode</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Change Passcode</DialogTitle>
                          <DialogDescription>
                            {passcodeSetup.step === 'current' && 'Enter your current passcode'}
                            {passcodeSetup.step === 'new' && 'Enter your new 6-digit passcode'}
                            {passcodeSetup.step === 'confirm' && 'Confirm your new passcode'}
                            {passcodeSetup.step === 'success' && 'Passcode updated successfully!'}
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-6 py-4">
                          {passcodeSetup.step !== 'success' ? (
                            <PasscodeInput
                              length={6}
                              onComplete={(code) => handlePasscodeSetup(passcodeSetup.step, code)}
                              autoFocus
                            />
                          ) : (
                            <div className="text-center space-y-4">
                              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                                <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
                              </div>
                              <p className="text-green-600 dark:text-green-400 font-medium">Passcode Updated!</p>
                            </div>
                          )}
                          
                          {passcodeSetup.step === 'current' && (
                            <p className="text-xs text-center text-muted-foreground">
                              For demo purposes, use: 123456
                            </p>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Biometric Authentication */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Fingerprint className="w-5 h-5" />
                Biometric Authentication
              </CardTitle>
              <CardDescription>Secure your account with fingerprint and face recognition</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Touch ID / Fingerprint */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <Fingerprint className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium">Touch ID / Fingerprint</p>
                      <p className="text-sm text-muted-foreground">Use your fingerprint to sign in</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {biometricSetup.enrolled.fingerprint && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        <Check className="w-3 h-3 mr-1" />
                        Enrolled
                      </Badge>
                    )}
                    <Switch 
                      checked={privacy.touchId}
                      onCheckedChange={(checked) => handlePrivacyChange('touchId', checked)}
                    />
                  </div>
                </div>
                
                {privacy.touchId && !biometricSetup.enrolled.fingerprint && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        Enroll Fingerprint
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Enroll Fingerprint</DialogTitle>
                        <DialogDescription>
                          Follow the instructions to set up fingerprint authentication
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6 py-4">
                        <div className="text-center space-y-4">
                          <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto">
                            <Fingerprint className={`w-10 h-10 text-blue-600 dark:text-blue-400 ${biometricSetup.enrolling ? 'animate-pulse' : ''}`} />
                          </div>
                          <div>
                            <h3 className="font-medium mb-2">
                              {biometricSetup.enrolling ? 'Enrolling...' : 'Ready to Enroll'}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {biometricSetup.enrolling 
                                ? 'Please place your finger on the sensor multiple times'
                                : 'Click the button below to start fingerprint enrollment'
                              }
                            </p>
                          </div>
                          
                          {!biometricSetup.enrolling ? (
                            <Button 
                              onClick={() => handleBiometricEnroll('fingerprint')}
                              className="w-full"
                            >
                              Start Enrollment
                            </Button>
                          ) : (
                            <div className="w-full h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
              
              <Separator />
              
              {/* Face ID */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                      <Scan className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium">Face ID</p>
                      <p className="text-sm text-muted-foreground">Use facial recognition to sign in</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {biometricSetup.enrolled.faceId && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        <Check className="w-3 h-3 mr-1" />
                        Enrolled
                      </Badge>
                    )}
                    <Switch 
                      checked={privacy.faceId}
                      onCheckedChange={(checked) => handlePrivacyChange('faceId', checked)}
                    />
                  </div>
                </div>
                
                {privacy.faceId && !biometricSetup.enrolled.faceId && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        Set up Face ID
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Set up Face ID</DialogTitle>
                        <DialogDescription>
                          Position your face in the camera frame to begin enrollment
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6 py-4">
                        <div className="text-center space-y-4">
                          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                            <Scan className={`w-10 h-10 text-green-600 dark:text-green-400 ${biometricSetup.enrolling ? 'animate-pulse' : ''}`} />
                          </div>
                          <div>
                            <h3 className="font-medium mb-2">
                              {biometricSetup.enrolling ? 'Scanning...' : 'Ready to Scan'}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {biometricSetup.enrolling 
                                ? 'Keep your face in the frame and move slowly'
                                : 'Click the button below to start Face ID setup'
                              }
                            </p>
                          </div>
                          
                          {!biometricSetup.enrolling ? (
                            <Button 
                              onClick={() => handleBiometricEnroll('faceId')}
                              className="w-full"
                            >
                              Start Face ID Setup
                            </Button>
                          ) : (
                            <div className="w-full h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
              
              {(privacy.touchId || privacy.faceId) && (
                <>
                  <Separator />
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">Enhanced Security</p>
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          Biometric data is stored securely on your device and never transmitted to our servers.
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Active Sessions */}
          <Card>
            <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
              <CardDescription>Devices currently logged into your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Current Session</p>
                    <p className="text-sm text-muted-foreground">MacBook Pro • Chrome • New York, NY</p>
                    <p className="text-xs text-muted-foreground">Active now</p>
                  </div>
                  <Badge>Current</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Mobile App</p>
                    <p className="text-sm text-muted-foreground">iPhone 15 • iOS App • New York, NY</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleEndSession('Mobile App')}>End Session</Button>
                </div>
              </div>
              
              <Button variant="destructive" className="w-full" onClick={handleEndAllSessions}>
                End All Other Sessions
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          {/* Display Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Display Preferences</CardTitle>
              <CardDescription>Customize your app appearance and behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Theme</Label>
                <Select defaultValue="system">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Language
                </Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="it">Italiano</SelectItem>
                    <SelectItem value="pt">Português</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Changes will take effect after page refresh</p>
              </div>
              
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Currency
                </Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($) - US Dollar</SelectItem>
                    <SelectItem value="EUR">EUR (€) - Euro</SelectItem>
                    <SelectItem value="GBP">GBP (£) - British Pound</SelectItem>
                    <SelectItem value="JPY">JPY (¥) - Japanese Yen</SelectItem>
                    <SelectItem value="CAD">CAD ($) - Canadian Dollar</SelectItem>
                    <SelectItem value="AUD">AUD ($) - Australian Dollar</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Currency changes affect all displayed amounts</p>
              </div>
            </CardContent>
          </Card>

          {/* Data & Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Data & Privacy
              </CardTitle>
              <CardDescription>Control your data and privacy settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={handleDownloadData}>
                  <Download className="w-4 h-4 mr-2" />
                  Download My Data
                </Button>
                <Button variant="outline" className="flex-1" onClick={handlePrivacySettings}>
                  <Eye className="w-4 h-4 mr-2" />
                  Privacy Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="w-5 h-5" />
                Danger Zone
              </CardTitle>
              <CardDescription>Irreversible actions for your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Button variant="outline" className="w-full" onClick={handleDeactivateAccount}>
                  Temporarily Deactivate Account
                </Button>
                <Button variant="destructive" className="w-full" onClick={handleDeleteAccount}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Permanently Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Update your personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" defaultValue="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" defaultValue="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="john.doe@example.com" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" defaultValue="123 Main Street" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" defaultValue="New York" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select defaultValue="ny">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ny">New York</SelectItem>
                      <SelectItem value="ca">California</SelectItem>
                      <SelectItem value="tx">Texas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" defaultValue="10001" />
                </div>
              </div>
              
              <Button onClick={handleSaveProfile}>Save Changes</Button>
            </CardContent>
          </Card>

          {/* Account Status */}
          <Card>
            <CardHeader>
              <CardTitle>Account Status</CardTitle>
              <CardDescription>Your account verification and status information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Email Verified</p>
                    <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                  </div>
                </div>
                <Badge>Verified</Badge>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Phone Verified</p>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <Badge>Verified</Badge>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-medium">Identity Verification</p>
                    <p className="text-sm text-muted-foreground">Government ID required</p>
                  </div>
                </div>
                <Badge variant="secondary">Pending</Badge>
              </div>
              
              <Button variant="outline" className="w-full" onClick={handleCompleteIdentityVerification}>
                Complete Identity Verification
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}