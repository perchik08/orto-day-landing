import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const variants = {
  primary:
    'border-0 bg-primary bg-gradient-to-r from-primary to-secondary text-white shadow-sm hover:from-primary-dark hover:to-secondary hover:shadow-card-hover hover:-translate-y-0.5',
  secondary:
    'bg-surface text-foreground border border-border hover:border-primary hover:bg-teal-soft/50 hover:shadow-card hover:-translate-y-0.5',
  warm:
    'bg-warm text-foreground shadow-sm hover:shadow-glow-warm hover:-translate-y-0.5',
  ghost:
    'bg-transparent text-primary hover:bg-teal-soft border border-transparent',
  link: 'bg-transparent text-primary underline-offset-4 hover:underline p-0 h-auto font-medium',
};

const sizes = {
  sm: 'h-10 px-4 text-sm rounded-xl',
  md: 'h-12 px-6 text-sm rounded-2xl',
  lg: 'h-14 px-8 text-base rounded-2xl',
};

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    className,
    href,
    as: Component,
    ...props
  },
  ref,
) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
    variants[variant],
    variant !== 'link' && sizes[size],
    className,
  );

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  const Tag = Component || 'button';
  return (
    <Tag ref={ref} className={classes} {...props}>
      {children}
    </Tag>
  );
});

export default Button;
