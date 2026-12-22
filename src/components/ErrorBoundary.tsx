import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Application Error:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF6F0] px-6 py-12 text-[#2C1B12]">
          <div className="max-w-lg w-full bg-[#FFFDFA] border border-[#E4D7C8] rounded-xl p-8 text-center">
            <h1 className="font-display text-2xl font-semibold mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[#664D3E] mb-6 leading-relaxed">
              We ran into an unexpected issue displaying this section. Please reload the page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#2C1B12] text-[#FAF6F0] text-sm font-medium rounded-lg hover:bg-[#3F271B] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
