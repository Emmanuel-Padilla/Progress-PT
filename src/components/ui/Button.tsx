import { useLanguage } from '@/hooks/useLanguage';
import { localizedPath } from '@/utils/locale';
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer select-none whitespace-normal text-center disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2';

const variants: Record<Variant, string> = {
  primary:
    'bg-[linear-gradient(135deg,#1aa98d_0%,#0f876f_35%,#0c4d45_100%)] text-white shadow-[0_20px_44px_rgba(23,122,104,0.38)] hover:-translate-y-1 hover:shadow-[0_32px_64px_rgba(24,119,103,0.48)] active:translate-y-0 active:shadow-[0_12px_28px_rgba(24,119,103,0.24)] ring-1 ring-white/20 hover:ring-white/40',
  secondary:
    'bg-surface text-text-primary border border-border-strong hover:border-brand-400 hover:bg-brand-50/80 hover:-translate-y-1 shadow-[0_16px_40px_rgba(15,39,35,0.08)] dark:hover:bg-brand-950/30 dark:shadow-[0_16px_40px_rgba(0,0,0,0.2)] ring-1 ring-border-subtle/50 hover:ring-brand-400/50',
  outline:
    'bg-transparent text-white border border-white/40 backdrop-blur-sm hover:bg-white/10 hover:-translate-y-0.5',
  ghost: 'bg-transparent text-text-primary hover:bg-surface-muted',
};

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2.5',
  md: 'text-[0.95rem] px-6 py-3.5',
  lg: 'text-base px-8 py-4',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  children?: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', icon, iconPosition = 'right', className, children, ...props }, ref) => {
    const { language } = useLanguage();
    const classes = cn(base, variants[variant], sizes[size], className);

    if (props.as === 'a') {
      const { as: _as, ...anchorProps } = props;
      return (
        <a ref={ref as never} className={classes} {...anchorProps} href={anchorProps.href.startsWith('/') && !anchorProps.href.startsWith('//') ? localizedPath(anchorProps.href, language) : anchorProps.href}>
          {icon && iconPosition === 'left' && icon}
          {children}
          {icon && iconPosition === 'right' && icon}
        </a>
      );
    }

    const { as: _as, ...buttonProps } = props as ButtonAsButton;
    return (
      <button ref={ref as never} className={classes} {...buttonProps}>
        {icon && iconPosition === 'left' && icon}
        {children}
        {icon && iconPosition === 'right' && icon}
      </button>
    );
  },
);

Button.displayName = 'Button';
