import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  /**
   * Display variant:
   * - 'light': Default full-color transparent logo for white / light gray backgrounds.
   * - 'dark-surface': Elegant frosted light plinth to display the authentic full-color logo on dark backdrops.
   * - 'dark-contrast': Monochrome platinum-white silhouette for minimal dark surfaces without background plinth.
   * - 'auto': Light transparent on light surfaces, subtle plinth in dark mode.
   */
  variant?: 'light' | 'dark-surface' | 'dark-contrast' | 'auto';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  variant = 'light',
  size = 'md',
  className,
  priority = false,
}: BrandLogoProps) {
  // Sizing preserving exact 3508 / 2480 (1.4145) aspect ratio
  const sizeStyles = {
    sm: 'h-10 w-[57px]',      // Compact
    md: 'h-12 w-[68px] sm:h-14 sm:w-[79px]', // Standard Header
    lg: 'h-16 w-[91px] sm:h-20 sm:w-[113px]', // Hero / Large
  };

  if (variant === 'dark-surface') {
    return (
      <div
        className={cn(
          'inline-flex items-center justify-center rounded-xl bg-white/95 px-2.5 py-1 shadow-xs border border-white/20 transition-all hover:bg-white',
          className
        )}
      >
        <div className={cn('relative', sizeStyles[size])}>
          <Image
            src="/assets/brand/ruxium-logo.png"
            alt="RUXIUM TECHNOLOGIES"
            width={3508}
            height={2480}
            className="h-full w-full object-contain"
            priority={priority}
          />
        </div>
      </div>
    );
  }

  if (variant === 'dark-contrast') {
    return (
      <div className={cn('relative inline-block', sizeStyles[size], className)}>
        <Image
          src="/assets/brand/ruxium-logo.png"
          alt="RUXIUM TECHNOLOGIES"
          width={3508}
          height={2480}
          className="h-full w-full object-contain brightness-0 invert opacity-95 transition-opacity hover:opacity-100"
          priority={priority}
        />
      </div>
    );
  }

  if (variant === 'auto') {
    return (
      <div className={cn('relative inline-block', sizeStyles[size], className)}>
        {/* Light mode: authentic full-color */}
        <Image
          src="/assets/brand/ruxium-logo.png"
          alt="RUXIUM TECHNOLOGIES"
          width={3508}
          height={2480}
          className="h-full w-full object-contain dark:hidden"
          priority={priority}
        />
        {/* Dark mode: crisp high-contrast silhouette */}
        <Image
          src="/assets/brand/ruxium-logo.png"
          alt="RUXIUM TECHNOLOGIES"
          width={3508}
          height={2480}
          className="hidden h-full w-full object-contain brightness-0 invert opacity-95 dark:block"
          priority={priority}
        />
      </div>
    );
  }

  // Default 'light' variant (authentic full-color on light transparent surface)
  return (
    <div className={cn('relative inline-block', sizeStyles[size], className)}>
      <Image
        src="/assets/brand/ruxium-logo.png"
        alt="RUXIUM TECHNOLOGIES"
        width={3508}
        height={2480}
        className="h-full w-full object-contain transition-opacity hover:opacity-95"
        priority={priority}
      />
    </div>
  );
}
