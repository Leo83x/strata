import React from 'react'

interface StrataLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  theme?: 'dark' | 'light'
  showWordmark?: boolean
  className?: string
}

export const StrataSymbol: React.FC<{ className?: string }> = ({ className = 'w-12 h-10' }) => (
  <img
    src="/strata-symbol.png"
    alt=""
    aria-hidden="true"
    draggable={false}
    className={`object-contain select-none drop-shadow-[0_4px_18px_rgba(0,184,232,0.22)] ${className}`}
  />
)

export const StrataLogo: React.FC<StrataLogoProps> = ({
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  if (!showWordmark) {
    const iconSize =
      size === 'sm'
        ? 'h-9 w-auto'
        : size === 'xl'
          ? 'h-16 sm:h-20 w-auto'
          : size === 'lg'
            ? 'h-14 sm:h-16 w-auto'
            : 'h-12 sm:h-14 w-auto'
    return <StrataSymbol className={`${iconSize} ${className}`} />
  }

  const sizeMap = {
    sm: {
      gap: 'gap-1.5',
      symbol: 'h-10 sm:h-11',
      wordmark: 'h-[26px] sm:h-[30px]',
    },
    md: {
      gap: 'gap-1.5 sm:gap-2',
      symbol: 'h-11 sm:h-13 lg:h-[54px]',
      wordmark: 'h-[29px] sm:h-[34px] lg:h-[37px]',
    },
    lg: {
      gap: 'gap-2 sm:gap-2.5',
      symbol: 'h-12 sm:h-15 lg:h-[66px]',
      wordmark: 'h-[32px] sm:h-[40px] lg:h-[45px]',
    },
    xl: {
      gap: 'gap-2 sm:gap-3',
      symbol: 'h-14 sm:h-[72px] lg:h-[82px]',
      wordmark: 'h-[36px] sm:h-[48px] lg:h-[54px]',
    },
  }[size]

  return (
    <span
      role="img"
      aria-label="STRATA INTELLIGENCE"
      className={`inline-flex items-center ${sizeMap.gap} select-none ${className}`}
    >
      <img
        src="/strata-symbol.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${sizeMap.symbol} w-auto object-contain shrink-0 drop-shadow-[0_4px_18px_rgba(0,184,232,0.24)]`}
      />
      <img
        src="/strata-wordmark.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${sizeMap.wordmark} w-auto object-contain shrink-0 translate-y-[1px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]`}
      />
    </span>
  )
}
