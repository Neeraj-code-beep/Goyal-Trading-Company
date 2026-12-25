'use client'

import React, { ButtonHTMLAttributes, forwardRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragEnd' | 'onDragStart' | 'onAnimationStart'> {
  variant?: 'primary' | 'secondary' | 'accent' | 'tertiary' | 'dark-surface' | 'light-surface' | 'text'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  loading?: boolean
  asChild?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled,
      asChild = false,
      icon,
      iconPosition = 'left',
      children,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion()

    const baseStyles = 'inline-flex items-center justify-center font-sans font-medium transition-all duration-200 ease-out select-none disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary focus-visible:ring-offset-white'
    
    const variants = {
      primary: 'bg-primary text-white border border-transparent shadow-sm hover:bg-primary-light active:bg-primary-dark',
      secondary: 'bg-transparent text-primary border border-primary hover:bg-primary/5 active:bg-primary/10',
      accent: 'bg-accent text-white border border-transparent shadow-sm hover:bg-accent-dark active:bg-accent-dark',
      tertiary: 'bg-transparent text-gray-700 border-transparent hover:text-primary hover:underline hover:underline-offset-4',
      'dark-surface': 'bg-white text-primary border border-transparent shadow-sm hover:bg-gray-100 active:bg-gray-200',
      'light-surface': 'bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white/20 active:bg-white/30',
      text: 'bg-transparent text-primary border-transparent hover:text-accent hover:underline hover:underline-offset-4',
    }
    
    const sizes = {
      sm: 'px-4 py-2 text-xs min-h-[38px] rounded-md tracking-wider uppercase',
      md: 'px-6 py-2.5 text-sm min-h-[44px] rounded-lg tracking-wider uppercase',
      lg: 'px-8 py-3.5 text-base min-h-[50px] rounded-lg tracking-wider uppercase',
    }
    
    const buttonContent = (
      <>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin flex-shrink-0" />}
        {!loading && icon && iconPosition === 'left' && <span className="mr-2 flex-shrink-0">{icon}</span>}
        <span>{children}</span>
        {!loading && icon && iconPosition === 'right' && <span className="ml-2 flex-shrink-0">{icon}</span>}
      </>
    )

    const motionProps = !prefersReducedMotion && variant !== 'tertiary' && variant !== 'text'
      ? {
          whileHover: { y: -1 },
          whileTap: { y: 0, scale: 0.99 },
          transition: { duration: 0.15, ease: 'easeOut' },
        }
      : {}

    if (asChild && React.isValidElement<{ className?: string }>(children)) {
      return (
        <motion.span
          className={cn('inline-flex', fullWidth && 'w-full')}
          {...motionProps}
        >
          {React.cloneElement(children, {
            className: cn(
              baseStyles,
              variants[variant],
              sizes[size],
              fullWidth && 'w-full',
              className,
              children.props.className
            ),
          })}
        </motion.span>
      )
    }

    if (asChild) {
      return (
        <motion.span
          className={cn(
            baseStyles,
            variants[variant],
            sizes[size],
            fullWidth && 'w-full',
            className
          )}
          {...motionProps}
        >
          {buttonContent}
        </motion.span>
      )
    }

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled || loading}
        {...motionProps}
        {...props}
      >
        {buttonContent}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
