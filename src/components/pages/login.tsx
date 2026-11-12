import image_39e9bc28f4d03024a78e834fbff4e985d3feffd1 from 'figma:asset/39e9bc28f4d03024a78e834fbff4e985d3feffd1.png';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { PasscodeInput } from '../ui/passcode-input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowRight, Shield, Banknote, TrendingUp, Fingerprint, Lock, User, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (userData: any) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passcode, setPasscode] = useState('');
  const [authMethod, setAuthMethod] = useState('email');
  const [biometricSupported, setBiometricSupported] = useState(true);
  const [biometricLoading, setBiometricLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    onLogin({
      name: 'John Doe',
      email: email || 'john.doe@example.com',
      id: '1'
    });
  };

  const handlePasscodeComplete = (code: string) => {
    setError('');
    if (code === '123456') { // Demo passcode
      onLogin({
        name: 'John Doe',
        email: 'john.doe@example.com',
        id: '1'
      });
    } else {
      setError('Invalid passcode. Try 123456 for demo.');
    }
  };

  const handleBiometricAuth = async () => {
    setBiometricLoading(true);
    setError('');
    
    try {
      // Simulate biometric authentication
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success
      onLogin({
        name: 'John Doe',
        email: 'john.doe@example.com',
        id: '1'
      });
    } catch (error) {
      setError('Biometric authentication failed. Please try again.');
    } finally {
      setBiometricLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Main Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo and branding */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-xl border border-white/20 mb-4">
              <img 
                src={image_39e9bc28f4d03024a78e834fbff4e985d3feffd1} 
                alt="FinStack Logo" 
                className="w-12 h-12 rounded-lg object-cover"
              />
            </div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-white mb-2">FinStack</h1>
            <p className="text-slate-600 dark:text-slate-400">Your gateway to financial freedom</p>
          </div>

          {/* Login Card */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-2xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">Welcome back</h2>
              <p className="text-slate-600 dark:text-slate-400">Choose your preferred sign-in method</p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <Tabs value={authMethod} onValueChange={setAuthMethod} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-slate-100/80 dark:bg-slate-800/80 rounded-xl p-1">
                <TabsTrigger value="email" className="rounded-lg flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Email
                </TabsTrigger>
                <TabsTrigger value="passcode" className="rounded-lg flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Passcode
                </TabsTrigger>
                <TabsTrigger value="biometric" className="rounded-lg flex items-center gap-2" disabled={!biometricSupported}>
                  <Fingerprint className="w-4 h-4" />
                  Biometric
                </TabsTrigger>
              </TabsList>

              <TabsContent value="email" className="space-y-4">
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white/50 dark:bg-slate-900/50 border-slate-200/50 dark:border-slate-700/50 rounded-xl h-12 focus:bg-white dark:focus:bg-slate-900"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password" className="text-slate-700 dark:text-slate-300">Password</Label>
                      <Link to="/forgot-password" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-white/50 dark:bg-slate-900/50 border-slate-200/50 dark:border-slate-700/50 rounded-xl h-12 focus:bg-white dark:focus:bg-slate-900"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full h-12 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 font-medium group"
                  >
                    Sign In
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="passcode" className="space-y-6">
                <div className="text-center space-y-4">
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-white mb-2">Enter your 6-digit passcode</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">For demo, use: 123456</p>
                  </div>
                  
                  <PasscodeInput
                    length={6}
                    value={passcode}
                    onChange={setPasscode}
                    onComplete={handlePasscodeComplete}
                    autoFocus
                    className="mb-4"
                  />
                  
                  <Button
                    variant="outline"
                    onClick={() => setAuthMethod('email')}
                    className="w-full rounded-xl"
                  >
                    Use Email Instead
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="biometric" className="space-y-6">
                <div className="text-center space-y-6">
                  <div className="mx-auto w-20 h-20 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                    <Fingerprint className={`w-10 h-10 text-blue-600 dark:text-blue-400 ${biometricLoading ? 'animate-pulse' : ''}`} />
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-white mb-2">
                      {biometricLoading ? 'Authenticating...' : 'Biometric Authentication'}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {biometricLoading 
                        ? 'Please wait while we verify your identity'
                        : 'Touch the fingerprint sensor or look at the camera'
                      }
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <Button
                      onClick={handleBiometricAuth}
                      disabled={biometricLoading}
                      className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium"
                    >
                      {biometricLoading ? 'Authenticating...' : 'Start Biometric Auth'}
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={() => setAuthMethod('email')}
                      disabled={biometricLoading}
                      className="w-full rounded-xl"
                    >
                      Use Email Instead
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
              <p className="text-center text-slate-600 dark:text-slate-400">
                Don't have an account?{' '}
                <Link to="/signup" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                  Create account
                </Link>
              </p>
            </div>
          </div>

          {/* Features showcase */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white/30 dark:bg-slate-800/30 backdrop-blur-xl rounded-xl border border-white/20 dark:border-slate-700/50">
              <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="text-xs text-slate-600 dark:text-slate-400">Bank-grade Security</p>
            </div>
            <div className="text-center p-4 bg-white/30 dark:bg-slate-800/30 backdrop-blur-xl rounded-xl border border-white/20 dark:border-slate-700/50">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <p className="text-xs text-slate-600 dark:text-slate-400">Smart Analytics</p>
            </div>
            <div className="text-center p-4 bg-white/30 dark:bg-slate-800/30 backdrop-blur-xl rounded-xl border border-white/20 dark:border-slate-700/50">
              <Banknote className="w-6 h-6 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
              <p className="text-xs text-slate-600 dark:text-slate-400">All-in-One Platform</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}