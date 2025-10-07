import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, BarChart3, Users, TrendingUp, AlertCircle } from 'lucide-react'
import { useFormContext } from '../context/FormContext'
import Button from '../components/Button'

const Dashboard = () => {
  const { forms, analytics } = useFormContext()

  const StatCard = ({ icon: Icon, title, value, trend, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-card">
      <div className="flex items-center justify-between mb-4">
        <Icon className="w-8 h-8 text-primary" />
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-success' : 'text-error'}`}>
            {trend > 0 ? '+' : ''}{trend}%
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Dashboard</h1>
          <p className="text-text-muted">Monitor your form performance and user interactions</p>
        </div>
        <Link to="/builder">
          <Button variant="primary" className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Create Form</span>
          </Button>
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Users}
          title="Total Submissions"
          value={analytics.totalSubmissions.toLocaleString()}
          trend={12.5}
          description="This month"
        />
        <StatCard
          icon={AlertCircle}
          title="Error Rate"
          value={`${analytics.errorRate}%`}
          trend={-3.2}
          description="Down from last month"
        />
        <StatCard
          icon={TrendingUp}
          title="Corrections Accepted"
          value={`${analytics.correctionsAccepted}%`}
          trend={8.1}
          description="Auto-correct success rate"
        />
        <StatCard
          icon={BarChart3}
          title="Abandonment Rate"
          value={`${analytics.abandonmentRate}%`}
          trend={-5.7}
          description="Users leaving forms"
        />
      </div>

      {/* Forms List */}
      <div className="bg-white rounded-lg shadow-card">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text">Your Forms</h2>
        </div>
        
        {forms.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No forms yet</h3>
            <p className="text-text-muted mb-6">Create your first form to start collecting validated submissions</p>
            <Link to="/builder">
              <Button variant="primary">
                Create Your First Form
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-6 font-medium text-text-muted">Form Name</th>
                  <th className="text-left py-4 px-6 font-medium text-text-muted">Submissions</th>
                  <th className="text-left py-4 px-6 font-medium text-text-muted">Error Rate</th>
                  <th className="text-left py-4 px-6 font-medium text-text-muted">Last Updated</th>
                  <th className="text-left py-4 px-6 font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {forms.map((form) => (
                  <tr key={form.id} className="border-b border-border hover:bg-surface/50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-text">{form.name}</div>
                        <div className="text-sm text-text-muted">{form.description}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-text">{form.submissions.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        form.errorRate < 10 
                          ? 'bg-success/10 text-success' 
                          : form.errorRate < 20 
                          ? 'bg-warning/10 text-warning'
                          : 'bg-error/10 text-error'
                      }`}>
                        {form.errorRate}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-text-muted">
                      {new Date(form.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <Link to="/analytics">
                          <Button variant="ghost" size="sm">
                            View Analytics
                          </Button>
                        </Link>
                        <Link to="/builder">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Usage Meter */}
      <div className="mt-8 bg-white rounded-lg shadow-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-text">Monthly Usage</h3>
          <span className="text-sm text-text-muted">Free Plan</span>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between text-sm text-text-muted mb-2">
            <span>Submissions</span>
            <span>156 / 100</span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: '100%' }}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <p className="text-sm text-text-muted">
            You've exceeded your free plan limit. Upgrade to continue validating forms.
          </p>
          <Button variant="primary" size="sm">
            Upgrade Plan
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard