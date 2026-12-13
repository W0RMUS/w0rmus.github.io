import type { ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends CommonProps {
  href: string;
  download?: string;
}

interface ActionButtonProps extends CommonProps {
  href?: undefined;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}

export type ButtonProps = LinkButtonProps | ActionButtonProps;

/** Pill button from the design system. Renders a link when given href. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'sm', icon, className, children } = props;
  const classes = ['btn', `btn-${variant}`, size !== 'sm' && `btn-${size}`]
    .concat(className ?? [])
    .filter(Boolean)
    .join(' ');

  if (props.href !== undefined) {
    return (
      <a href={props.href} download={props.download} className={classes}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={classes}
    >
      {icon}
      {children}
    </button>
  );
}
