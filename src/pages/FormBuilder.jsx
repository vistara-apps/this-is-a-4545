import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Plus, Trash2, Settings, Eye } from 'lucide-react'
import { useFormContext } from '../context/FormContext'
import Button from '../components/Button'
import SmartInput from '../components/SmartInput'

const FormBuilder = () => {
  const { createForm } = useFormContext()
  const [formName, setFormName] = useState('Contact Form')
  const [formDescription, setFormDescription] = useState('Basic contact form with validation')
  const [fields, setFields] = useState([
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
    }
  ])
  
  const [previewMode, setPreviewMode] = useState(false)
  const [previewData, setPreviewData] = useState({})

  const fieldTypes = [
    { value: 'text', label: 'Text Input' },
    { value: 'email', label: 'Email Address' },
    { value: 'phone', label: 'Phone Number' },
    { value: 'textarea', label: 'Text Area' },
    { value: 'select', label: 'Dropdown' },
    { value: 'checkbox', label: 'Checkbox' },
    { value: 'radio', label: 'Radio Buttons' }
  ]

  const addField = (type) => {
    const newField = {
      id: `field_${Date.now()}`,
      type,
      label: `New ${type} Field`,
      placeholder: `Enter ${type}`,
      required: false,
      autoCorrectEnabled: type === 'email' || type === 'phone'
    }
    setFields([...fields, newField])
  }

  const updateField = (fieldId, updates) => {
    setFields(fields.map(field => 
      field.id === fieldId ? { ...field, ...updates } : field
    ))
  }

  const removeField = (fieldId) => {
    setFields(fields.filter(field => field.id !== fieldId))
  }

  const handlePreviewInputChange = (fieldId, value, validation) => {
    setPreviewData(prev => ({ ...prev, [fieldId]: value }))
  }

  const generateEmbedCode = () => {
    return `<!-- SmartForm Embed Code -->
<div id="smartform-${Date.now()}"></div>
<script src="https://cdn.smartform.app/embed.js"></script>
<script>
  SmartForm.embed({
    formId: "form_${Date.now()}",
    target: "#smartform-${Date.now()}",
    fields: ${JSON.stringify(fields, null, 2)}
  });
</script>`
  }

  const handleSaveForm = () => {
    const formData = {
      name: formName,
      description: formDescription,
      fields,
      embedCode: generateEmbedCode()
    }
    
    createForm(formData)
    alert('Form saved successfully!')
  }

  if (previewMode) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => setPreviewMode(false)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Builder</span>
            </Button>
            <h1 className="text-2xl font-bold text-text">Preview: {formName}</h1>
          </div>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-lg shadow-card p-8">
          <h3 className="text-xl font-semibold text-text mb-2">{formName}</h3>
          <p className="text-text-muted mb-6">{formDescription}</p>
          
          <form className="space-y-6">
            {fields.map((field) => (
              <SmartInput
                key={field.id}
                id={field.id}
                type={field.type}
                label={field.label}
                placeholder={field.placeholder}
                value={previewData[field.id] || ''}
                onChange={handlePreviewInputChange}
                required={field.required}
                autoCorrectEnabled={field.autoCorrectEnabled}
                validationRules={field.validationRules || {}}
                tutorialEnabled={field.tutorialEnabled}
              />
            ))}
            
            <Button type="submit" variant="primary" className="w-full">
              Submit Form
            </Button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Link to="/dashboard">
            <Button variant="ghost" className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-text">Form Builder</h1>
        </div>
        
        <div className="flex space-x-3">
          <Button 
            variant="secondary" 
            onClick={() => setPreviewMode(true)}
            className="flex items-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSaveForm}
            className="flex items-center space-x-2"
          >
            <span>Save Form</span>
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form Settings */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-card p-6 mb-6">
            <h3 className="text-lg font-semibold text-text mb-4">Form Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Form Name</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Field Types */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-text mb-4">Add Fields</h3>
            
            <div className="grid grid-cols-1 gap-2">
              {fieldTypes.map((type) => (
                <Button
                  key={type.value}
                  variant="ghost"
                  onClick={() => addField(type.value)}
                  className="justify-start"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {type.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Form Builder Canvas */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-text">Form Fields</h3>
              <span className="text-sm text-text-muted">{fields.length} fields</span>
            </div>

            {fields.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-text-muted" />
                </div>
                <h4 className="text-lg font-medium text-text mb-2">No fields yet</h4>
                <p className="text-text-muted">Add fields from the sidebar to start building your form</p>
              </div>
            ) : (
              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div key={field.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-medium text-text">Field {index + 1}</span>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Settings className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeField(field.id)}
                        >
                          <Trash2 className="w-4 h-4 text-error" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text mb-1">Field Type</label>
                        <select
                          value={field.type}
                          onChange={(e) => updateField(field.id, { type: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                        >
                          {fieldTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text mb-1">Label</label>
                        <input
                          type="text"
                          value={field.label}
                          onChange={(e) => updateField(field.id, { label: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text mb-1">Placeholder</label>
                        <input
                          type="text"
                          value={field.placeholder}
                          onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                        />
                      </div>
                      
                      <div className="flex items-center space-x-4 pt-6">
                        <label className="flex items-center text-sm">
                          <input
                            type="checkbox"
                            checked={field.required}
                            onChange={(e) => updateField(field.id, { required: e.target.checked })}
                            className="mr-2"
                          />
                          Required
                        </label>
                        
                        {(field.type === 'email' || field.type === 'phone') && (
                          <label className="flex items-center text-sm">
                            <input
                              type="checkbox"
                              checked={field.autoCorrectEnabled}
                              onChange={(e) => updateField(field.id, { autoCorrectEnabled: e.target.checked })}
                              className="mr-2"
                            />
                            Auto-correct
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Embed Code */}
          {fields.length > 0 && (
            <div className="mt-6 bg-white rounded-lg shadow-card p-6">
              <h3 className="text-lg font-semibold text-text mb-4">Embed Code</h3>
              <div className="bg-surface rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-text-muted whitespace-pre">
                  {generateEmbedCode()}
                </code>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="mt-3"
                onClick={() => navigator.clipboard.writeText(generateEmbedCode())}
              >
                Copy Code
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FormBuilder