import { ReactNode } from 'react';

interface MobileContainerProps {
  children: ReactNode;
  className?: string;
}

export function MobileContainer({ children, className = '' }: MobileContainerProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0a0f1a] p-4">
      <div 
        className={`w-full max-w-[375px] h-[812px] bg-[#0F172A] overflow-hidden relative shadow-2xl ${className}`}
        style={{ maxHeight: '812px' }}
      >
        {children}
      </div>
    </div>
  );
}
