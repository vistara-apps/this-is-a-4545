import React from 'react'
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react'

const ValidationBubble = ({ type, message, onSuggestionClick }) => {
  const getIcon = () => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-4 h-4 text-error" />
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success" />
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning" />
      case 'correcting':
        return <Info className="w-4 h-4 text-warning" />
      default:
        return <Info className="w-4 h-4 text-primary" />
    }
  }

  const getBubbleColor = () => {
    switch (type) {
      case 'error':
        return 'bg-error/10 border-error/20 text-error'
      case 'success':
        return 'bg-success/10 border-success/20 text-success'
      case 'warning':
        return 'bg-warning/10 border-warning/20 text-warning'
      case 'correcting':
        return 'bg-warning/10 border-warning/20 text-warning'
      default:
        return 'bg-primary/10 border-primary/20 text-primary'
    }
  }

  return (
    <div className={`
      validation-bubble mt-2 p-3 rounded-lg border flex items-start space-x-2 text-sm
      ${getBubbleColor()}
    `}>
      {getIcon()}
      <div className="flex-1">
        <p>{message}</p>
        {onSuggestionClick && (
          <button
            onClick={onSuggestionClick}
            className="mt-1 text-xs underline hover:no-underline"
          >
            Apply suggestion
          </button>
        )}
      </div>
    </div>
  )
}

export default ValidationBubble