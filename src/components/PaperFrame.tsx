import type { CSSProperties, ReactNode } from 'react';

/**
 * Parchment photo mount — padding + drop shadow + slight rotation,
 * giving images a printed-and-pinned look. Used in About + Location.
 */
export default function PaperFrame({
  children,
  rotate = 0,
  shadow = '0 24px 50px rgba(43,31,20,0.22)',
  className,
}: {
  children: ReactNode;
  rotate?: number;
  shadow?: string;
  className?: string;
}) {
  const style: CSSProperties = {
    transform: `rotate(${rotate}deg)`,
    boxShadow: shadow,
  };
  return (
    <div className={`relative bg-parchment p-3 ${className ?? ''}`} style={style}>
      {children}
    </div>
  );
}
