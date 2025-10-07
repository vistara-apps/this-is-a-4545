import React, { useState } from 'react'
import SmartInput from './SmartInput'
import ValidationBubble from './ValidationBubble'
import Button from './Button'

const SmartFormDemo = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  })
  
  const [validationState, setValidationState] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (fieldId, value, validation) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }))
    setValidationState(prev => ({ ...prev, [fieldId]: validation }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Check if all required fields are valid
    const isValid = Object.values(validationState).every(state => 
      state?.status === 'success' || state?.status === 'valid'
    )
    
    if (isValid) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-card p-8 text-center">
        <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-text mb-2">Form Submitted Successfully!</h3>
        <p className="text-text-muted">Thanks to real-time validation, no errors were found.</p>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-card p-8">
      <h3 className="text-xl font-semibold text-text mb-6">Contact Us</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <SmartInput
          id="name"
          type="text"
          label="Full Name"
          placeholder="John Smith"
          value={formData.name}
          onChange={handleInputChange}
          required
          validationRules={{ minLength: 2 }}
        />
        
        <SmartInput
          id="email"
          type="email"
          label="Email Address"
          placeholder="john@company.com"
          value={formData.email}
          onChange={handleInputChange}
          required
          autoCorrectEnabled
        />
        
        <SmartInput
          id="phone"
          type="phone"
          label="Phone Number"
          placeholder="(555) 123-4567"
          value={formData.phone}
          onChange={handleInputChange}
          autoCorrectEnabled
        />
        
        <SmartInput
          id="company"
          type="text"
          label="Company Name"
          placeholder="Acme Inc."
          value={formData.company}
          onChange={handleInputChange}
        />
        
        <Button
          type="submit"
          variant="primary"
          className="w-full"
        >
          Submit Form
        </Button>
      </form>
      
      <div className="mt-6 text-sm text-text-muted text-center">
        <p>Try typing "john@gmial.com" in the email field to see auto-correction in action!</p>
      </div>
    </div>
  )
}

export default SmartFormDemo