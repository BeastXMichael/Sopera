import { cn } from '@/lib/utils';
import React from 'react';

const Logo = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('font-extrabold text-2xl tracking-tight text-primary', className)}
      {...props}
    >
      SOPERA
    </div>
  );
});

Logo.displayName = 'Logo';

export default Logo;
