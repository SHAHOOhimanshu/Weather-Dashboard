import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="glass-card border-accent-rose/30 bg-accent-rose/5 p-6 text-center">
          <div className="text-4xl mb-3">⚠️</div>
          <h3 className="text-lg font-semibold text-accent-rose mb-2">Something went wrong</h3>
          <p className="text-sm text-slate-400 mb-4">{this.state.error?.message || 'An unexpected error occurred.'}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Simple API error display component
export const ErrorMessage = ({ message, onRetry }) => (
  <div className="glass-card border-accent-rose/30 bg-accent-rose/5 p-6 text-center animate-fade-in">
    <div className="text-3xl mb-3">🌩️</div>
    <h3 className="text-base font-semibold text-accent-rose mb-2">Failed to Load Data</h3>
    <p className="text-sm text-slate-400 mb-4">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-primary">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Retry
      </button>
    )}
  </div>
);

export default ErrorBoundary;
