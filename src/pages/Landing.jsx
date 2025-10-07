import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, AlertCircle, TrendingUp, Zap } from 'lucide-react'
import SmartFormDemo from '../components/SmartFormDemo'

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-text mb-6">
              Never lose a user to a
              <span className="block text-primary">bad form again</span>
            </h1>
            <p className="text-xl text-text-muted mb-8 max-w-2xl mx-auto">
              Real-time form validation and guidance that prevents user input errors before submission, 
              reducing form abandonment and support tickets by 40%+.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/dashboard"
                className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-hover transition-colors"
              >
                Try Free Demo
              </Link>
              <Link
                to="/builder"
                className="border border-border text-text px-8 py-3 rounded-lg font-medium hover:bg-surface transition-colors"
              >
                Build Your Form
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">See SmartForm in Action</h2>
            <p className="text-lg text-text-muted">
              Try filling out this form to experience real-time validation and smart corrections
            </p>
          </div>
          <SmartFormDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">Powerful Features</h2>
            <p className="text-lg text-text-muted">Everything you need to create forms that users love</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-card">
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Real-time Validation</h3>
              <p className="text-text-muted">
                Instant feedback as users type. No more waiting until form submission to see errors.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card">
              <CheckCircle className="w-8 h-8 text-success mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Smart Auto-Correct</h3>
              <p className="text-text-muted">
                AI-powered typo detection for emails, phones, and addresses. One-click fixes.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card">
              <AlertCircle className="w-8 h-8 text-warning mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Interactive Tutorials</h3>
              <p className="text-text-muted">
                Contextual help for complex fields. Users learn by doing, not reading docs.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-card">
              <TrendingUp className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Analytics Dashboard</h3>
              <p className="text-text-muted">
                Track field-level performance. Know exactly where users struggle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-text-muted">Choose the plan that fits your needs</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-semibold text-text mb-4">Free</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-text">$0</span>
                <span className="text-text-muted">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  100 submissions/month
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Basic validation rules
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Email support
                </li>
              </ul>
              <Link
                to="/dashboard"
                className="block w-full text-center border border-border text-text px-6 py-3 rounded-lg font-medium hover:bg-surface transition-colors"
              >
                Get Started
              </Link>
            </div>
            
            <div className="border-2 border-primary rounded-lg p-8 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
              <h3 className="text-xl font-semibold text-text mb-4">Starter</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-text">$29</span>
                <span className="text-text-muted">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  5,000 submissions/month
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  All validation features
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Basic analytics
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Priority support
                </li>
              </ul>
              <Link
                to="/dashboard"
                className="block w-full text-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-hover transition-colors"
              >
                Start Free Trial
              </Link>
            </div>
            
            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-semibold text-text mb-4">Pro</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-text">$99</span>
                <span className="text-text-muted">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Unlimited submissions
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Advanced analytics
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Custom validation rules
                </li>
                <li className="flex items-center text-text-muted">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  White-label options
                </li>
              </ul>
              <Link
                to="/dashboard"
                className="block w-full text-center border border-border text-text px-6 py-3 rounded-lg font-medium hover:bg-surface transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing