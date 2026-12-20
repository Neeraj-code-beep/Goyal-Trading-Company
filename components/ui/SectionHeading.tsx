import React from 'react'
import { cn } from '@/lib/utils'

export interface SectionHeadingProps {
  overline?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  dark?: boolean
  className?: string
}

export function SectionHeading({
  overline,
  title,
  description,
  align = 'center',
  as: Component = 'h2',
  dark = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <div
      className={cn(
        'space-y-3 mb-10 md:mb-14',
        isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl',
        className
      )}
    >
      {overline && (
        <span
          className={cn(
            'inline-block font-sans text-xs md:text-sm font-semibold tracking-widest uppercase',
            dark ? 'text-accent' : 'text-accent'
          )}
        >
          {overline}
        </span>
      )}
      <Component
        className={cn(
          'font-sans font-bold tracking-tight',
          Component === 'h1' && 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl',
          Component === 'h2' && 'text-2xl sm:text-3xl md:text-4xl',
          Component === 'h3' && 'text-xl sm:text-2xl md:text-3xl',
          dark ? 'text-white' : 'text-primary'
        )}
      >
        {title}
      </Component>
      {description && (
        <p
          className={cn(
            'font-body text-base md:text-lg leading-relaxed',
            dark ? 'text-white/80' : 'text-gray-600',
            isCenter && 'mx-auto'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
