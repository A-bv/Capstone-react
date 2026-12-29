import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
    // When this value changes, a shown error is cleared. The app passes the
    // current route path, so moving to another page leaves the error behind
    // instead of showing the fallback until a reload.
    resetKey?: unknown;
}

interface State {
    hasError: boolean;
}

// Catches render-time errors in the tree below it and shows a fallback
// instead of a blank page. Error boundaries must be class components.
class ErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        // A real app would report this to an error-tracking service.
        console.error('Unhandled UI error:', error, info);
    }

    componentDidUpdate(prevProps: Props) {
        // Clear a shown error once resetKey changes (the visitor navigated), so
        // the fallback doesn't linger on the next page.
        if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
            this.setState({ hasError: false });
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div role="alert" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                    <h1>Something went wrong</h1>
                    <p>An unexpected error occurred. Reloading usually fixes it.</p>
                    <button type="button" onClick={() => window.location.reload()}>
                        Reload
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
