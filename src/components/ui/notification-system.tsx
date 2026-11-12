import React, { createContext, useContext, useState, useCallback } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './alert-dialog';
import { Alert, AlertDescription, AlertTitle } from './alert';
import { Button } from './button';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  persistent?: boolean;
  actionButton?: {
    text: string;
    action: () => void;
  };
}

interface AlertData {
  title: string;
  message: string;
  type?: 'info' | 'warning' | 'error' | 'success';
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmOnly?: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  showAlert: (data: AlertData) => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [alertData, setAlertData] = useState<AlertData | null>(null);

  const showAlert = useCallback((data: AlertData) => {
    setAlertData(data);
  }, []);

  const addNotification = useCallback((notification: Omit<Notification, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification = { ...notification, id };
    
    setNotifications(prev => [...prev, newNotification]);

    // Auto-remove notification after duration (default 5 seconds)
    if (!notification.persistent) {
      const duration = notification.duration || 5000;
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const handleAlertConfirm = () => {
    if (alertData?.onConfirm) {
      alertData.onConfirm();
    }
    setAlertData(null);
  };

  const handleAlertCancel = () => {
    if (alertData?.onCancel) {
      alertData.onCancel();
    }
    setAlertData(null);
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'error':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getNotificationStyle = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-green-200 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-100';
      case 'warning':
        return 'border-orange-200 bg-orange-50 text-orange-900 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-100';
      case 'error':
        return 'border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100';
      default:
        return 'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-100';
    }
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      showAlert,
      addNotification,
      removeNotification,
      clearAllNotifications
    }}>
      {children}
      
      {/* Alert Dialog */}
      <AlertDialog open={!!alertData} onOpenChange={(open) => !open && setAlertData(null)}>
        <AlertDialogContent className="sm:max-w-[500px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              {alertData?.type && getAlertIcon(alertData.type)}
              {alertData?.title}
            </AlertDialogTitle>
            <AlertDialogDescription className="whitespace-pre-line text-left">
              {alertData?.message}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            {!alertData?.confirmOnly && (
              <AlertDialogCancel onClick={handleAlertCancel}>
                {alertData?.cancelText || 'Cancel'}
              </AlertDialogCancel>
            )}
            <AlertDialogAction onClick={handleAlertConfirm}>
              {alertData?.confirmText || 'OK'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-3 max-w-md">
        {notifications.map((notification) => (
          <Alert
            key={notification.id}
            className={`${getNotificationStyle(notification.type)} block shadow-lg animate-in slide-in-from-right duration-300 min-w-80`}
          >
            <div className="flex items-start gap-3">
              {getNotificationIcon(notification.type)}
              <div className="flex-1 min-w-0">
                <AlertTitle className="text-sm font-medium leading-5">{notification.title}</AlertTitle>
                <AlertDescription className="text-sm leading-5 mt-1">{notification.message}</AlertDescription>
                {notification.actionButton && (
                  <div className="mt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 px-3 text-xs"
                      onClick={() => {
                        notification.actionButton!.action();
                        removeNotification(notification.id);
                      }}
                    >
                      {notification.actionButton.text}
                    </Button>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 hover:bg-transparent opacity-70 hover:opacity-100"
                onClick={() => removeNotification(notification.id)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          </Alert>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

// Utility functions for common use cases
export const useAlert = () => {
  const { showAlert } = useNotifications();
  
  return {
    showInfo: (title: string, message: string, onConfirm?: () => void) => {
      showAlert({
        title,
        message,
        type: 'info',
        confirmText: 'OK',
        onConfirm,
        confirmOnly: true
      });
    },
    
    showSuccess: (title: string, message: string, onConfirm?: () => void) => {
      showAlert({
        title,
        message,
        type: 'success',
        confirmText: 'OK',
        onConfirm,
        confirmOnly: true
      });
    },
    
    showWarning: (title: string, message: string, onConfirm?: () => void) => {
      showAlert({
        title,
        message,
        type: 'warning',
        confirmText: 'OK',
        onConfirm,
        confirmOnly: true
      });
    },
    
    showError: (title: string, message: string, onConfirm?: () => void) => {
      showAlert({
        title,
        message,
        type: 'error',
        confirmText: 'OK',
        onConfirm,
        confirmOnly: true
      });
    },
    
    showConfirm: (title: string, message: string, onConfirm: () => void, onCancel?: () => void) => {
      showAlert({
        title,
        message,
        type: 'warning',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        onConfirm,
        onCancel,
        confirmOnly: false
      });
    }
  };
};

export const useToast = () => {
  const { addNotification } = useNotifications();
  
  return {
    success: (title: string, message: string, duration?: number, actionButton?: {text: string; action: () => void}) => {
      addNotification({ type: 'success', title, message, duration, actionButton });
    },
    
    error: (title: string, message: string, duration?: number, actionButton?: {text: string; action: () => void}) => {
      addNotification({ type: 'error', title, message, duration, actionButton });
    },
    
    warning: (title: string, message: string, duration?: number, actionButton?: {text: string; action: () => void}) => {
      addNotification({ type: 'warning', title, message, duration, actionButton });
    },
    
    info: (title: string, message: string, duration?: number, actionButton?: {text: string; action: () => void}) => {
      addNotification({ type: 'info', title, message, duration, actionButton });
    }
  };
};