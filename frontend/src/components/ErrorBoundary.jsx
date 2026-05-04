import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 p-6">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-2xl w-full border border-red-200">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Something went wrong.
            </h1>
            <div className="mb-4">
              <p className="text-gray-700 font-semibold">Error:</p>
              <pre className="mt-2 bg-gray-100 p-4 rounded text-sm text-red-800 overflow-auto border border-gray-300">
                {this.state.error && this.state.error.toString()}
              </pre>
            </div>
            <div>
              <p className="text-gray-700 font-semibold mb-2">Stack Trace:</p>
              <details className="whitespace-pre-wrap text-xs text-gray-600 bg-gray-50 p-4 rounded border border-gray-200 max-h-60 overflow-auto">
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </details>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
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

export default ErrorBoundary;
