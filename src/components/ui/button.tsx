import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '~/lib/utils'

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pr-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        teal: 'bg-pr-teal text-white shadow-lg shadow-pr-teal/25 hover:bg-pr-teal-oscuro active:translate-y-px',
        ambar:
          'bg-pr-ambar text-pr-tinta shadow-lg shadow-pr-ambar/30 hover:bg-pr-ambar-claro active:translate-y-px',
        contorno:
          'border border-pr-teal/35 bg-white/80 text-pr-tinta hover:border-pr-teal hover:bg-pr-teal/5',
        blanco: 'bg-white text-pr-tinta shadow-lg shadow-black/10 hover:bg-pr-crema',
        outlineBlanco: 'border border-white/50 text-white hover:bg-white/10',
        wa: 'bg-wa text-white shadow-lg shadow-wa/25 hover:bg-wa/90',
        fantasma: 'text-pr-teal hover:bg-pr-teal/10',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-7 text-[15px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'teal',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
