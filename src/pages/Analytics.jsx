import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, TrendingUp, AlertCircle, Users, CheckCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useFormContext } from '../context/FormContext'
import Button from '../components/Button'

const Analytics = () => {
  const { forms, analytics } = useFormContext()
  const [selectedForm, setSelectedForm] = useState(forms[0]?.id || null)
  const [timeRange, setTimeRange] = useState('7d')

  // Sample analytics data
  const submissionData = [
    { date: '2024-01-01', submissions: 45, errors: 8 },
    { date: '2024-01-02', submissions: 52, errors: 6 },
    { date: '2024-01-03', submissions: 38, errors: 12 },
    { date: '2024-01-04', submissions: 61, errors: 5 },
    { date: '2024-01-05', submissions: 48, errors: 9 },
    { date: '2024-01-06', submissions: 55, errors: 7 },
    { date: '2024-01-07', submissions: 43, errors: 10 }
  ]

  const fieldPerformance = [
    { field: 'Email', errors: 23, corrections: 18, errorRate: 12.5 },
    { field: 'Phone', errors: 15, corrections: 12, errorRate: 8.2 },
    { field: 'Name', errors: 8, corrections: 2, errorRate: 4.1 },
    { field: 'Company', errors: 5, corrections: 1, errorRate: 2.8 }
  ]

  const errorPatterns = [
    { pattern: 'Invalid email format', count: 45, example: 'user@domain' },
    { pattern: 'Missing domain extension', count: 23, example: 'user@domain' },
    { pattern: 'Phone number too short', count: 18, example: '555-123' },
    { pattern: 'Common typos in domain', count: 12, example: 'user@gmial.com' }
  ]

  const StatCard = ({ icon: Icon, title, value, change, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-card">
      <div className="flex items-center justify-between mb-4">
        <Icon className="w-8 h-8 text-primary" />
        {change && (
          <span className={`text-sm font-medium ${change > 0 ? 'text-success' : 'text-error'}`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <h3 className="text-2xl font-bold text-text mb-1">{value}</h3>
      <p className="text-sm text-text-muted">{description}</p>
    </div>
  )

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
          <h1 className="text-3xl font-bold text-text">Analytics</h1>
        </div>
        
        <div className="flex space-x-3">
          <select
            value={selectedForm}
            onChange={(e) => setSelectedForm(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg text-sm"
          >
            <option value="">All Forms</option>
            {forms.map((form) => (
              <option key={form.id} value={form.id}>
                {form.name}
              </option>
            ))}
          </select>
          
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Users}
          title="Total Submissions"
          value="1,247"
          change={12.5}
          description="This period"
        />
        <StatCard
          icon={AlertCircle}
          title="Error Rate"
          value="8.2%"
          change={-3.2}
          description="Down from last period"
        />
        <StatCard
          icon={CheckCircle}
          title="Corrections Accepted"
          value="62%"
          change={8.1}
          description="Auto-correct success rate"
        />
        <StatCard
          icon={TrendingUp}
          title="Completion Rate"
          value="84.7%"
          change={5.7}
          description="Users completing forms"
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Submissions Over Time */}
        <div className="bg-white p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">Submissions Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={submissionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="submissions" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Field Performance */}
        <div className="bg-white p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">Field Error Rates</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fieldPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="field" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="errorRate" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Tables */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Field Performance Table */}
        <div className="bg-white rounded-lg shadow-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-text">Field Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-6 font-medium text-text-muted">Field</th>
                  <th className="text-left py-3 px-6 font-medium text-text-muted">Errors</th>
                  <th className="text-left py-3 px-6 font-medium text-text-muted">Corrections</th>
                  <th className="text-left py-3 px-6 font-medium text-text-muted">Error Rate</th>
                </tr>
              </thead>
              <tbody>
                {fieldPerformance.map((field, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="py-3 px-6 font-medium text-text">{field.field}</td>
                    <td className="py-3 px-6 text-text">{field.errors}</td>
                    <td className="py-3 px-6 text-text">{field.corrections}</td>
                    <td className="py-3 px-6">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        field.errorRate < 5 
                          ? 'bg-success/10 text-success' 
                          : field.errorRate < 10 
                          ? 'bg-warning/10 text-warning'
                          : 'bg-error/10 text-error'
                      }`}>
                        {field.errorRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Common Error Patterns */}
        <div className="bg-white rounded-lg shadow-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-text">Common Error Patterns</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {errorPatterns.map((pattern, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-surface rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-text">{pattern.pattern}</div>
                    <div className="text-sm text-text-muted">Example: {pattern.example}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-text">{pattern.count}</div>
                    <div className="text-xs text-text-muted">occurrences</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="mt-8 bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Insights & Recommendations</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-text mb-1">Improving Email Validation</h4>
                <p className="text-sm text-text-muted">
                  Email field has the highest error rate. Consider adding more specific placeholder text 
                  and enabling auto-correction suggestions.
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-success mt-0.5" />
              <div>
                <h4 className="font-medium text-text mb-1">Great Progress</h4>
                <p className="text-sm text-text-muted">
                  Your correction acceptance rate increased by 8.1% this month. Users are finding 
                  the auto-suggestions helpful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics