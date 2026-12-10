import React from 'react';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'default' | 'narrow' | 'wide';
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className = '',
  maxWidth = 'default',
}) => {
  const widthClasses = {
    narrow: 'max-w-4xl',
    default: 'max-w-[1320px]',
    wide: 'max-w-[1440px]',
  }[maxWidth];

  return (
    <main className={`min-h-[75vh] mx-auto px-4 sm:px-6 pt-4 pb-8 ${widthClasses} ${className}`}>
      {children}
    </main>
  );
};
