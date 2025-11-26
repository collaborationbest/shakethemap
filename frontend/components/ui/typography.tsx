import { cn } from "@/lib/utils"

export function H1({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn("scroll-m-20 font-extrabold text-4xl tracking-tight lg:text-5xl", className)}
      {...props}
    />
  )
}

export function H2({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("scroll-m-20 font-semibold text-3xl tracking-tight first:mt-0", className)}
      {...props}
    />
  )
}

export function H3({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("scroll-m-20 font-semibold text-2xl tracking-tight first:mt-0", className)}
      {...props}
    />
  )
}

export function H4({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h4
      className={cn("scroll-m-20 font-semibold text-xl tracking-tight first:mt-0", className)}
      {...props}
    />
  )
}

export function P({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-muted-foreground leading-7 whitespace-pre-line", className)}
      {...props}
    />
  )
}

export function Muted({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-muted-foreground text-sm whitespace-pre-line", className)}
      {...props}
    />
  )
}

export function Small({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <small
      className={cn("font-medium text-sm leading-none", className)}
      {...props}
    />
  )
}
