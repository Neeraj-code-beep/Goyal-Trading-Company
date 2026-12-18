import React from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'outline' | 'interactive'
}

export function Card({
  variant = 'default',
  className,
  children,
  ...props
}: CardProps) {
  const variantClasses = {
    default: 'bg-white border border-gray-200/80 shadow-sm',
    subtle: 'bg-surface-neutral border border-gray-200/60 shadow-none',
    outline: 'bg-transparent border border-gray-200',
    interactive: 'bg-white border border-gray-200/80 shadow-sm hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-pointer',
  }

  return (
    <div
      className={cn(
        'rounded-lg p-6',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mb-4 space-y-1.5', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({
  className,
  as: Component = 'h3',
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & { as?: 'h2' | 'h3' | 'h4' }) {
  return (
    <Component
      className={cn('font-sans font-semibold text-lg text-primary tracking-tight', className)}
      {...props}
    >
      {children}
    </Component>
  )
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('font-body text-sm text-gray-600 leading-relaxed', className)} {...props}>
      {children}
    </p>
  )
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('space-y-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mt-6 pt-4 border-t border-gray-100 flex items-center justify-between', className)} {...props}>
      {children}
    </div>
  )
}
