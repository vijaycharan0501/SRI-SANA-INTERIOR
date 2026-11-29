import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Premium button component.
 * variant: 'primary' | 'outline' | 'outline-gold' | 'ghost'
 * as: 'button' | 'link' | 'a'
 */
export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  icon,
  ...props
}) {
  const baseClass = `btn-${variant} ${className}`;

  const inner = (
    <>
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </>
  );

  if (to) {
    return <Link to={to} className={baseClass} {...props}>{inner}</Link>;
  }
  if (href) {
    return <a href={href} className={baseClass} target="_blank" rel="noopener noreferrer" {...props}>{inner}</a>;
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      {...props}
    >
      {inner}
    </button>
  );
}
