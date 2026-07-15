import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Catches render-time errors from the tree below it. Without this, any thrown
 * error unmounts the whole app and leaves the user with a blank screen and no
 * indication of what happened. Here we surface a visible fallback and log the
 * error (with its component stack) so the failure is propagated rather than
 * silently swallowed.
 */
export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: ErrorBoundaryProps;
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Bariga Digital: unhandled render error', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            background: '#0a0a0a',
            color: '#f5f5f5',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
            Something went wrong.
          </h1>
          <p style={{ maxWidth: '28rem', color: '#a1a1aa', marginBottom: '1.5rem' }}>
            The page failed to load. Please refresh to try again, or reach us
            directly on WhatsApp.
          </p>
          <a
            href="https://wa.me/254114347008"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.65rem 1.25rem',
              borderRadius: '0.375rem',
              background: '#FF6B35',
              color: '#fff',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Contact Bariga Digital
          </a>
        </div>
      );
    }

    return this.props.children;
  }
}
