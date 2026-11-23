import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import * as React from "react"

const inputVariants = cva(
  "w-full min-w-0 rounded-md border border-input bg-transparent text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:border-0 file:bg-transparent file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      inputSize: {
        default: "h-9 px-2.5 py-1 file:h-7 file:text-sm",
        lg: "h-11.5 px-4 py-2 file:h-8 file:text-sm",
        xl: "h-14 px-4 py-3 file:h-9 file:text-base",
      },
      textAlign: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
    },
    defaultVariants: {
      inputSize: "default",
      textAlign: "left",
    },
  }
)

export type InputProps = Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>

function Input({ className, inputSize, textAlign, type, ...props }: InputProps) {
  return (
    <input
      type={type ?? "text"}
      data-slot="input"
      className={cn(inputVariants({ inputSize, textAlign }), className)}
      {...props}
    />
  )
}

export { Input, inputVariants }
