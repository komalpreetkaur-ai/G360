import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-bg-page p-6 text-center font-sans">
          <div className="bg-bg-surface p-8 rounded-xl shadow-xl border border-border-default/80 max-w-md w-full flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-error-container text-error flex items-center justify-center mb-4 text-2xl font-normal">
              !
            </div>
            <h2 className="text-[14.5px] font-bold text-text-primary mb-2">Something went wrong</h2>
            <p className="text-xs text-text-secondary mb-6 leading-relaxed">
              An unexpected error occurred while rendering the page. Click reload to refresh the application.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-sm font-normal transition-all shadow-sm cursor-pointer"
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
