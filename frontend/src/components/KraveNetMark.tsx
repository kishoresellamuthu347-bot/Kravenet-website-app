import { useId } from 'react';

interface KraveNetMarkProps {
  className?: string;
}

export function KraveNetMark({ className = 'h-full w-full' }: KraveNetMarkProps) {
  const uid = useId().replace(/:/g, '');
  const gkId = `gk-${uid}`;
  const gnId = `gn-${uid}`;

  return (
    <svg
      viewBox="60 60 1370 830"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gkId}
          gradientUnits="userSpaceOnUse"
          x1="78"
          y1="700"
          x2="884"
          y2="300"
        >
          <stop offset="0" stopColor="#073EA2" />
          <stop offset="0.5" stopColor="#0586C7" />
          <stop offset="1" stopColor="#06B9E2" />
        </linearGradient>
        <linearGradient id={gnId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DDDEE0" />
          <stop offset="0.5" stopColor="#FAFAFA" />
          <stop offset="1" stopColor="#C6C7C9" />
        </linearGradient>
      </defs>
      <path
        id="letter-k"
        fill={`url(#${gkId})`}
        d="M78 185L180 85H288V437L645 85H884L532 425L933 863H680L403 550L287 657V861H187L78 751Z"
      />
      <path
        id="letter-n"
        fill={`url(#${gnId})`}
        d="M666 385L885 170L1220 565V85H1308L1408 180V765L1314 861H1242L849 392V688L666 485Z"
      />
    </svg>
  );
}
