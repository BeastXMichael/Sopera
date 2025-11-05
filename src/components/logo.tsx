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
      src="https://i.freeimage.host/2024/07/28/KZcUMUN.png"
      alt="Sopera Logo"
      width={120}
      height={30}
      className={cn('w-auto h-8', className)}
      {...props}
    />
  );
});

Logo.displayName = 'Logo';

export default Logo;
