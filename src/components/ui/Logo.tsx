interface LogoProps {
  variant?: 'full' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'navy' | 'white';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/Navy_Shield_Graduation_Swoosh_Logo_63dfacf6.png';

const SIZE_MAP = {
  sm: { icon: 30, sizeClass: 'h-[30px] w-[30px]', text: 'text-[16px]' },
  md: { icon: 36, sizeClass: 'h-9 w-9', text: 'text-[18px]' },
  lg: { icon: 44, sizeClass: 'h-11 w-11', text: 'text-[22px]' },
};

export function Logo({
  variant = 'full',
  size = 'md',
  tone = 'navy',
  className = '',
}: LogoProps) {
  const { icon, sizeClass, text } = SIZE_MAP[size];
  const wordmarkPrimary = tone === 'navy' ? 'text-[#142A4F]' : 'text-white';
  const wordmarkAccent = tone === 'navy' ? 'text-[#356AE6]' : 'text-[#93B4FF]';

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt={variant === 'mark' ? 'InternShield' : ''}
        aria-hidden={variant === 'full' ? true : undefined}
        width={icon}
        height={icon}
        className={[
          sizeClass,
          'shrink-0 object-contain internshield-logo-mark',
          tone === 'navy' ? 'mix-blend-multiply' : 'rounded-md bg-white p-0.5',
        ].join(' ')}
        decoding="async"
      />
      {variant === 'full' && (
        <span
          className={`font-display font-bold tracking-[-0.02em] leading-none ${text} ${wordmarkPrimary}`}
        >
          Intern<span className={wordmarkAccent}>Shield</span>
        </span>
      )}
    </span>
  );
}
