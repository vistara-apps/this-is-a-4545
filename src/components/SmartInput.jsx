import React, { useState, useRef, useEffect } from 'react'
import { CheckCircle, AlertCircle, Info } from 'lucide-react'
import { parsePhoneNumber, isValidPhoneNumber } from 'libphonenumber-js'
import ValidationBubble from './ValidationBubble'

const SmartInput = ({
  id,
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  required = false,
  autoCorrectEnabled = false,
  validationRules = {},
  tutorialEnabled = false,
  className = ''
}) => {
  const [focused, setFocused] = useState(false)
  const [validationState, setValidationState] = useState({ status: 'idle' })
  const [showTutorial, setShowTutorial] = useState(false)
  const inputRef = useRef(null)

  // Email domain suggestions for auto-correction
  const commonDomains = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 
    'company.com', 'business.com', 'email.com'
  ]

  const validateInput = (inputValue) => {
    if (required && !inputValue.trim()) {
      return { status: 'error', message: `${label} is required` }
    }

    if (!inputValue.trim()) {
      return { status: 'idle' }
    }

    switch (type) {
      case 'email':
        return validateEmail(inputValue)
      case 'phone':
        return validatePhone(inputValue)
      case 'text':
        return validateText(inputValue)
      default:
        return { status: 'success' }
    }
  }

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
    if (!emailRegex.test(email)) {
      if (email.includes('@') && !email.includes('.')) {
        return { 
          status: 'error', 
          message: 'Email must include domain (e.g., @gmail.com)' 
        }
      }
      return { status: 'error', message: 'Please enter a valid email address' }
    }

    // Check for common typos in domain
    if (autoCorrectEnabled) {
      const [localPart, domain] = email.split('@')
      const suggestion = getSuggestion(domain, commonDomains)
      
      if (suggestion && suggestion !== domain) {
        return {
          status: 'correcting',
          message: `Did you mean ${localPart}@${suggestion}?`,
          suggestion: `${localPart}@${suggestion}`
        }
      }
    }

    return { status: 'success', message: 'Valid email address' }
  }

  const validatePhone = (phone) => {
    try {
      if (phone.length < 10) {
        return { status: 'warning', message: 'Please enter a complete phone number' }
      }
      
      const phoneNumber = parsePhoneNumber(phone, 'US')
      if (phoneNumber && phoneNumber.isValid()) {
        return { status: 'success', message: 'Valid phone number' }
      }
    } catch (error) {
      // Continue to error case
    }
    
    return { status: 'error', message: 'Please enter a valid phone number' }
  }

  const validateText = (text) => {
    if (validationRules.minLength && text.length < validationRules.minLength) {
      return { 
        status: 'error', 
        message: `Must be at least ${validationRules.minLength} characters` 
      }
    }
    
    if (text.length >= 2) {
      return { status: 'success' }
    }
    
    return { status: 'idle' }
  }

  // Simple string similarity for domain suggestions
  const getSuggestion = (input, suggestions) => {
    const lowercaseInput = input.toLowerCase()
    
    // Direct typo corrections
    const typoMap = {
      'gmial.com': 'gmail.com',
      'gmai.com': 'gmail.com',
      'yahooo.com': 'yahoo.com',
      'hotmial.com': 'hotmail.com',
      'outlok.com': 'outlook.com'
    }
    
    if (typoMap[lowercaseInput]) {
      return typoMap[lowercaseInput]
    }
    
    // Find closest match
    let bestMatch = null
    let bestScore = 0
    
    suggestions.forEach(suggestion => {
      const score = calculateSimilarity(lowercaseInput, suggestion)
      if (score > bestScore && score > 0.6) {
        bestScore = score
        bestMatch = suggestion
      }
    })
    
    return bestMatch
  }

  const calculateSimilarity = (str1, str2) => {
    const longer = str1.length > str2.length ? str1 : str2
    const shorter = str1.length > str2.length ? str2 : str1
    
    if (longer.length === 0) return 1.0
    
    const editDistance = levenshteinDistance(longer, shorter)
    return (longer.length - editDistance) / longer.length
  }

  const levenshteinDistance = (str1, str2) => {
    const matrix = []
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i]
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1]
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          )
        }
      }
    }
    
    return matrix[str2.length][str1.length]
  }

  const formatPhoneNumber = (phoneNumber) => {
    const cleaned = phoneNumber.replace(/\D/g, '')
    if (cleaned.length <= 3) return cleaned
    if (cleaned.length <= 6) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`
  }

  useEffect(() => {
    const validation = validateInput(value)
    setValidationState(validation)
    onChange(id, value, validation)
  }, [value])

  const handleInputChange = (e) => {
    let newValue = e.target.value
    
    // Auto-format phone numbers
    if (type === 'phone') {
      newValue = formatPhoneNumber(newValue)
    }
    
    onChange(id, newValue, validationState)
  }

  const handleSuggestionClick = () => {
    if (validationState.suggestion) {
      onChange(id, validationState.suggestion, { status: 'success' })
    }
  }

  const getBorderColor = () => {
    switch (validationState.status) {
      case 'error':
        return 'border-error'
      case 'success':
        return 'border-success'
      case 'correcting':
        return 'border-warning'
      case 'warning':
        return 'border-warning'
      default:
        return focused ? 'border-primary' : 'border-border'
    }
  }

  const getFocusClass = () => {
    switch (validationState.status) {
      case 'error':
        return 'field-error-ring'
      default:
        return 'field-focus-ring'
    }
  }

  const getIcon = () => {
    switch (validationState.status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-error" />
      case 'correcting':
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-warning" />
      default:
        return null
    }
  }

  const getContextualPlaceholder = () => {
    if (type === 'email') {
      return focused ? 'john@company.com' : placeholder
    }
    if (type === 'phone') {
      return focused ? '(555) 123-4567' : placeholder
    }
    return placeholder
  }

  return (
    <div className={`relative ${className}`}>
      <label className="block text-sm font-medium text-text mb-2">
        {label}
        {required && <span className="text-error ml-1">*</span>}
        {tutorialEnabled && (
          <button
            type="button"
            onClick={() => setShowTutorial(!showTutorial)}
            className="ml-2 text-primary hover:text-primary-hover"
          >
            <Info className="w-4 h-4 inline" />
          </button>
        )}
      </label>
      
      <div className="relative">
        <input
          ref={inputRef}
          type={type === 'phone' ? 'tel' : type}
          value={value}
          onChange={handleInputChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={getContextualPlaceholder()}
          className={`
            w-full px-3 py-2 border rounded-lg transition-all duration-150 ease-smart
            ${getBorderColor()}
            ${getFocusClass()}
            placeholder-text-muted/60
            text-text
          `}
        />
        
        {getIcon() && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {getIcon()}
          </div>
        )}
      </div>
      
      {validationState.message && (
        <ValidationBubble
          type={validationState.status}
          message={validationState.message}
          onSuggestionClick={validationState.suggestion ? handleSuggestionClick : null}
        />
      )}
      
      {showTutorial && (
        <div className="mt-2 p-3 bg-surface border border-border rounded-lg text-sm text-text-muted">
          <p>
            {type === 'email' && 'Enter your email address. We\'ll check for common typos and suggest corrections.'}
            {type === 'phone' && 'Enter your phone number. It will be automatically formatted as you type.'}
            {type === 'text' && `Enter your ${label.toLowerCase()}. ${validationRules.minLength ? `Minimum ${validationRules.minLength} characters required.` : ''}`}
          </p>
        </div>
      )}
    </div>
  )
}

export default SmartInput