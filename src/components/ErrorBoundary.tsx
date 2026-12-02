import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './ui/Button';
import { getStoredLanguage, translateText } from '../i18n/I18nContext';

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
    let friendly = 'An unexpected error occurred while loading this page.';
    if (error?.message) {
      try {
        const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
        if (parsed.error?.includes('Missing or insufficient permissions')) {
          friendly =
            'Access to this resource was denied by backend security rules. Please ensure you are signed in with the right account role.';
        }
      } catch {
        // Non-JSON error message
      }
    }
    return { hasError: true, message: friendly };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      const lang = getStoredLanguage();
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E2E8F0] rounded-xl p-6 text-center space-y-4 shadow-xs">
            <div className="h-11 w-11 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] inline-flex items-center justify-center mx-auto">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-[18px] font-semibold text-[#142A4F]">
                {translateText(lang, 'Something went wrong')}
              </h1>
              <p className="text-[13px] text-[#64748B] mt-1.5 leading-relaxed">
                {translateText(lang, this.state.message)}
              </p>
            </div>
            <Button
              variant="primary"
              leftIcon={<RefreshCw className="h-4 w-4" />}
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
            >
              {translateText(lang, 'Reload Page')}
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
