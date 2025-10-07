import React, { createContext, useContext, useState, useEffect } from 'react'

const FormContext = createContext()

export const useFormContext = () => {
  const context = useContext(FormContext)
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider')
  }
  return context
}

export const FormProvider = ({ children }) => {
  const [forms, setForms] = useState([])
  const [currentForm, setCurrentForm] = useState(null)
  const [analytics, setAnalytics] = useState({
    totalSubmissions: 1247,
    errorRate: 8.2,
    correctionsAccepted: 62,
    abandonmentRate: 15.3
  })

  // Simulate data loading
  useEffect(() => {
    // Initialize with sample data
    const sampleForms = [
      {
        id: '1',
        name: 'Contact Form',
        description: 'Basic contact form with validation',
        fields: [
          {
            id: 'name',
            type: 'text',
            label: 'Full Name',
            placeholder: 'John Smith',
            required: true,
            validationRules: { minLength: 2 }
          },
          {
            id: 'email',
            type: 'email',
            label: 'Email Address',
            placeholder: 'john@company.com',
            required: true,
            autoCorrectEnabled: true
          },
          {
            id: 'phone',
            type: 'phone',
            label: 'Phone Number',
            placeholder: '(555) 123-4567',
            required: false,
            autoCorrectEnabled: true
          }
        ],
        submissions: 156,
        errorRate: 12.5,
        createdAt: new Date().toISOString()
      }
    ]
    setForms(sampleForms)
    setCurrentForm(sampleForms[0])
  }, [])

  const createForm = (formData) => {
    const newForm = {
      id: Date.now().toString(),
      ...formData,
      submissions: 0,
      errorRate: 0,
      createdAt: new Date().toISOString()
    }
    setForms(prev => [...prev, newForm])
    return newForm
  }

  const updateForm = (formId, updates) => {
    setForms(prev => prev.map(form => 
      form.id === formId ? { ...form, ...updates } : form
    ))
  }

  const trackEvent = (eventData) => {
    // Simulate event tracking
    console.log('Event tracked:', eventData)
  }

  const value = {
    forms,
    currentForm,
    setCurrentForm,
    analytics,
    createForm,
    updateForm,
    trackEvent
  }

  return (
    <FormContext.Provider value={value}>
      {children}
    </FormContext.Provider>
  )
}