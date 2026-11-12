import { useState, useRef, useEffect } from 'react';
import { cn } from './utils';

interface PasscodeInputProps {
  length?: number;
  onComplete?: (passcode: string) => void;
  onChange?: (passcode: string) => void;
  value?: string;
  disabled?: boolean;
  className?: string;
  autoFocus?: boolean;
}

export function PasscodeInput({ 
  length = 6, 
  onComplete, 
  onChange,
  value = '',
  disabled = false,
  className,
  autoFocus = false
}: PasscodeInputProps) {
  const [passcode, setPasscode] = useState(value);
  const [focusedIndex, setFocusedIndex] = useState(autoFocus ? 0 : -1);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    setPasscode(value);
  }, [value]);

  const handleInputChange = (index: number, inputValue: string) => {
    if (disabled) return;
    
    // Only allow numeric input
    const numericValue = inputValue.replace(/[^0-9]/g, '');
    
    if (numericValue.length > 1) {
      // Handle paste scenario
      const pastedCode = numericValue.slice(0, length);
      setPasscode(pastedCode);
      onChange?.(pastedCode);
      
      if (pastedCode.length === length) {
        onComplete?.(pastedCode);
        inputRefs.current[length - 1]?.blur();
      } else {
        const nextIndex = Math.min(pastedCode.length, length - 1);
        inputRefs.current[nextIndex]?.focus();
        setFocusedIndex(nextIndex);
      }
      return;
    }

    const newPasscode = passcode.split('');
    newPasscode[index] = numericValue;
    const updatedPasscode = newPasscode.join('').slice(0, length);
    
    setPasscode(updatedPasscode);
    onChange?.(updatedPasscode);

    if (numericValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
      setFocusedIndex(index + 1);
    }

    if (updatedPasscode.length === length) {
      onComplete?.(updatedPasscode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    
    if (e.key === 'Backspace') {
      if (!passcode[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        setFocusedIndex(index - 1);
      }
      
      const newPasscode = passcode.split('');
      newPasscode[index] = '';
      const updatedPasscode = newPasscode.join('');
      setPasscode(updatedPasscode);
      onChange?.(updatedPasscode);
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setFocusedIndex(index - 1);
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
      setFocusedIndex(index + 1);
    }
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  const handleBlur = () => {
    setFocusedIndex(-1);
  };

  return (
    <div className={cn("flex gap-2 justify-center", className)}>
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={passcode[index] || ''}
          onChange={(e) => handleInputChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onFocus={() => handleFocus(index)}
          onBlur={handleBlur}
          disabled={disabled}
          className={cn(
            "w-12 h-12 text-center border rounded-xl bg-white/50 dark:bg-slate-900/50 border-slate-200/50 dark:border-slate-700/50 transition-all",
            "focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none",
            focusedIndex === index && "border-blue-500 ring-2 ring-blue-500/20",
            disabled && "opacity-50 cursor-not-allowed",
            passcode[index] && "border-green-500 bg-green-50/50 dark:bg-green-950/20"
          )}
          placeholder="•"
        />
      ))}
    </div>
  );
}