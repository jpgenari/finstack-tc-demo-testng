import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { 
  Phone, 
  PhoneCall, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Clock,
  User,
  X
} from 'lucide-react';

interface CallInterfaceProps {
  open: boolean;
  onClose: () => void;
  callType: 'emergency' | 'regular';
}

export function CallInterface({ open, onClose, callType }: CallInterfaceProps) {
  const [callStatus, setCallStatus] = useState<'connecting' | 'ringing' | 'connected' | 'ended'>('connecting');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [agentInfo, setAgentInfo] = useState<any>(null);

  useEffect(() => {
    if (!open) return;

    // Simulate call progression
    const timer1 = setTimeout(() => setCallStatus('ringing'), 1000);
    const timer2 = setTimeout(() => {
      setCallStatus('connected');
      setAgentInfo({
        name: callType === 'emergency' ? 'Sarah Mitchell' : 'Michael Chen',
        role: callType === 'emergency' ? 'Emergency Support Specialist' : 'Customer Service Representative',
        department: callType === 'emergency' ? 'Emergency Response' : 'General Support',
        experience: callType === 'emergency' ? '8 years' : '5 years'
      });
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [open, callType]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    setTimeout(() => {
      onClose();
      setCallStatus('connecting');
      setCallDuration(0);
      setAgentInfo(null);
    }, 2000);
  };

  const getStatusDisplay = () => {
    switch (callStatus) {
      case 'connecting':
        return { text: 'Connecting...', color: 'bg-blue-500' };
      case 'ringing':
        return { text: 'Ringing...', color: 'bg-yellow-500' };
      case 'connected':
        return { text: 'Connected', color: 'bg-green-500' };
      case 'ended':
        return { text: 'Call Ended', color: 'bg-gray-500' };
    }
  };

  const status = getStatusDisplay();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            {callType === 'emergency' ? 'Emergency Support Call' : 'Support Call'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Call Status */}
          <div className="text-center space-y-4">
            <div className={`w-20 h-20 ${status.color} rounded-full flex items-center justify-center mx-auto animate-pulse`}>
              <PhoneCall className="w-10 h-10 text-white" />
            </div>
            
            <div>
              <Badge className={`${status.color} text-white mb-2`}>
                {status.text}
              </Badge>
              
              {callStatus === 'connected' && (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {formatTime(callDuration)}
                </div>
              )}
            </div>
          </div>

          {/* Agent Info */}
          {agentInfo && callStatus === 'connected' && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">{agentInfo.name}</p>
                    <p className="text-sm text-muted-foreground">{agentInfo.role}</p>
                    <p className="text-xs text-muted-foreground">{agentInfo.experience} experience</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Call Messages */}
          {callStatus === 'connecting' && (
            <div className="text-center text-sm text-muted-foreground">
              <p>Please wait while we connect you to our {callType === 'emergency' ? 'emergency' : 'support'} team...</p>
              <p className="mt-2">Estimated wait time: {callType === 'emergency' ? '< 30 seconds' : '< 2 minutes'}</p>
            </div>
          )}

          {callStatus === 'ringing' && (
            <div className="text-center text-sm text-muted-foreground">
              <p>Connecting you to the next available agent...</p>
            </div>
          )}

          {callStatus === 'connected' && (
            <div className="text-center text-sm text-muted-foreground">
              <p>You are now connected with {agentInfo?.name}</p>
              <p className="mt-1">How can we help you today?</p>
            </div>
          )}

          {callStatus === 'ended' && (
            <div className="text-center text-sm text-muted-foreground">
              <p>Thank you for calling FinStack!</p>
              <p className="mt-1">Call duration: {formatTime(callDuration)}</p>
            </div>
          )}

          {/* Call Controls */}
          {['connected'].includes(callStatus) && (
            <div className="flex justify-center space-x-4">
              <Button
                variant={isMuted ? "destructive" : "outline"}
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>
              
              <Button
                variant={isSpeakerOn ? "default" : "outline"}
                size="sm"
                onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              >
                {isSpeakerOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </Button>
              
              <Button
                variant="destructive"
                size="sm"
                onClick={handleEndCall}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Auto-close button for ended calls */}
          {callStatus === 'ended' && (
            <Button onClick={onClose} className="w-full">
              Close
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}