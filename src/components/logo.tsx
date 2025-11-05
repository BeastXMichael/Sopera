import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

const Logo = React.forwardRef<
  HTMLImageElement,
  Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'>
>(({ className, ...props }, ref) => {
  return (
    <Image
      ref={ref}
      src="/logo.jpg"
      alt="Sopera Logo"
      width={120}
      height={30}
      className={cn('w-auto h-8', className)}
      unoptimized
      {...props}
    />
  );
});

Logo.displayName = 'Logo';

export default Logo;
