import { useId } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useI18n } from '../../i18n/I18nContext';

export interface AnimatedThemeToggleProps {
  className?: string;
}

export function AnimatedThemeToggle({ className = '' }: AnimatedThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { tr } = useI18n();
  const rawId = useId();
  const maskId = `internshield-moon-mask-${rawId.replace(/:/g, '')}`;

  const isDark = resolvedTheme === 'dark';
  const label = isDark ? tr('Switch to light mode') : tr('Switch to dark mode');

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      data-theme-state={resolvedTheme}
      onClick={toggleTheme}
      className={[
        'internshield-theme-toggle',
        isDark ? 'internshield-theme-toggle--dark' : 'internshield-theme-toggle--light',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span aria-hidden="true" className="internshield-theme-toggle__track-glow" />
      <span aria-hidden="true" className="internshield-theme-toggle__orb">
        <span className="internshield-theme-toggle__sun-glow" />
        <svg
          className="internshield-theme-toggle__svg"
          viewBox="0 0 24 24"
          focusable="false"
        >
          <defs>
            <mask id={maskId}>
              <rect x="-12" y="-12" width="48" height="48" fill="white" />
              <circle
                cx="17.2"
                cy="12"
                r="9.3"
                fill="black"
                className="internshield-theme-toggle__cutout"
              />
            </mask>
          </defs>
          <circle
            cx="12"
            cy="12"
            r="10.8"
            mask={`url(#${maskId})`}
            className="internshield-theme-toggle__disc"
          />
        </svg>
      </span>
    </button>
  );
}
