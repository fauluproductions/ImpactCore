import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application error boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] px-6 py-16">
          <div className="max-w-lg w-full bg-white border border-slate-200 p-8">
            <p className="text-xs font-medium text-[#16856B] mb-2">Application notice</p>
            <h1 className="font-display text-2xl font-semibold text-[#102B46] mb-3">
              We encountered an unexpected issue
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Please reload the page to continue. If this persists in the administration portal,
              verify your account permissions and network connection.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#102B46] hover:bg-[#193d61] transition-colors"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
