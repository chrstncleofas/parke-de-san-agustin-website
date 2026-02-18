import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'fullscreen' | 'inline';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', variant = 'default' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const spinner = (
    <div
      className={`${sizeClasses[size]} border-park-beige border-t-park-gold rounded-full animate-spin`}
    />
  );

  if (variant === 'fullscreen') {
    return (
      <div className="fixed inset-0 bg-park-cream/90 flex items-center justify-center z-50">
        <div className="text-center">
          {spinner}
          <p className="font-body text-park-warm-gray mt-4 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <span className="inline-flex items-center">
        <div className={`${sizeClasses.sm} border-park-beige border-t-park-gold rounded-full animate-spin`} />
      </span>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      {spinner}
    </div>
  );
};

export default LoadingSpinner;
