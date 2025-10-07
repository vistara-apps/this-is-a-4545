import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary text-white hover:bg-primary-hover'
      case 'secondary':
        return 'border border-border text-text hover:bg-surface'
      case 'ghost':
        return 'text-text hover:bg-surface'
      case 'danger':
        return 'bg-error text-white hover:bg-error/90'
      default:
        return 'bg-primary text-white hover:bg-primary-hover'
    }
  }

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-sm'
      case 'md':
        return 'px-4 py-2'
      case 'lg':
        return 'px-6 py-3 text-lg'
      default:
        return 'px-4 py-2'
    }
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${getVariantClasses()}
        ${getSizeClasses()}
        rounded-lg font-medium transition-colors duration-150 ease-smart
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-primary/20
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button