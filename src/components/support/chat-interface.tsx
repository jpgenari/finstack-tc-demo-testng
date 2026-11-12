import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { 
  MessageCircle, 
  Send, 
  User, 
  Bot,
  Paperclip,
  MoreVertical,
  Clock
} from 'lucide-react';

interface ChatInterfaceProps {
  open: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent' | 'system';
  timestamp: Date;
  agentName?: string;
}

export function ChatInterface({ open, onClose }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [agentInfo, setAgentInfo] = useState<any>(null);
  const [chatStatus, setChatStatus] = useState<'connecting' | 'connected' | 'ended'>('connecting');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Initialize chat
    setTimeout(() => {
      setMessages([{
        id: '1',
        text: 'Welcome to FinStack Support! Please wait while we connect you to an agent...',
        sender: 'system',
        timestamp: new Date()
      }]);
    }, 500);

    setTimeout(() => {
      setAgentInfo({
        name: 'Emma Wilson',
        role: 'Customer Support Specialist',
        status: 'online'
      });
      setChatStatus('connected');
      
      setMessages(prev => [...prev, {
        id: '2',
        text: 'Hi! I\'m Emma, and I\'ll be assisting you today. How can I help you with your banking needs?',
        sender: 'agent',
        agentName: 'Emma Wilson',
        timestamp: new Date()
      }]);
    }, 3000);
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAgentTyping]);

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    
    // Simulate agent response
    setIsAgentTyping(true);
    setTimeout(() => {
      setIsAgentTyping(false);
      
      const agentResponse = getAgentResponse(inputValue);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: agentResponse,
        sender: 'agent',
        agentName: agentInfo?.name,
        timestamp: new Date()
      }]);
    }, 2000 + Math.random() * 2000);
  };

  const getAgentResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('balance') || lowerMessage.includes('account')) {
      return 'I can help you check your account balance. For security reasons, I\'ll need to verify your identity first. Can you please provide the last 4 digits of your account number?';
    }
    
    if (lowerMessage.includes('transfer') || lowerMessage.includes('send money')) {
      return 'I\'d be happy to help you with transfers. You can make transfers through our mobile app or online banking. Would you like me to walk you through the process?';
    }
    
    if (lowerMessage.includes('card') || lowerMessage.includes('debit') || lowerMessage.includes('credit')) {
      return 'I can assist with card-related issues. Are you having trouble with a specific card transaction, or do you need to report a lost/stolen card?';
    }
    
    if (lowerMessage.includes('loan') || lowerMessage.includes('mortgage')) {
      return 'For loan inquiries, I can provide general information and connect you with our lending specialists. What type of loan are you interested in?';
    }
    
    if (lowerMessage.includes('investment') || lowerMessage.includes('invest')) {
      return 'I\'d be glad to help with investment questions. Our investment team can provide detailed guidance. Would you like me to schedule a consultation with an investment advisor?';
    }
    
    if (lowerMessage.includes('fraud') || lowerMessage.includes('suspicious')) {
      return 'I take fraud concerns very seriously. I\'m immediately escalating this to our fraud prevention team. They will contact you within 15 minutes. In the meantime, please avoid using the affected account.';
    }
    
    return 'Thank you for that information. Let me look into this for you. Is there any additional context you can provide to help me assist you better?';
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg h-[600px] flex flex-col">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Support Chat
            </div>
            {agentInfo && (
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>{agentInfo.name}</span>
              </div>
            )}
          </DialogTitle>
        </DialogHeader>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${
                message.sender === 'user' 
                  ? 'bg-blue-500 text-white' 
                  : message.sender === 'agent'
                  ? 'bg-gray-100 dark:bg-gray-800'
                  : 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800'
              } rounded-lg p-3`}>
                {message.sender === 'agent' && message.agentName && (
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-3 h-3" />
                    <span className="text-xs font-medium">{message.agentName}</span>
                  </div>
                )}
                <p className="text-sm">{message.text}</p>
                <div className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))}
          
          {isAgentTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 max-w-[80%]">
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-3 h-3" />
                  <span className="text-xs font-medium">{agentInfo?.name}</span>
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t pt-4">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Paperclip className="w-4 h-4" />
            </Button>
            <Input 
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              disabled={chatStatus !== 'connected'}
            />
            <Button onClick={sendMessage} disabled={!inputValue.trim() || chatStatus !== 'connected'}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {chatStatus === 'connecting' && (
            <div className="text-center text-sm text-muted-foreground mt-2">
              Connecting to support agent...
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}