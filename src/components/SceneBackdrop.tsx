import { useState } from 'react';

interface SceneBackdropProps {
  src: string;
  className?: string;
  priority?: 'high' | 'auto';
}

/** Decorative full-bleed scene backdrop that degrades cleanly if missing. */
export function SceneBackdrop({
  src,
  className = 'absolute inset-0 w-full h-full object-cover object-center',
  priority = 'auto',
}: SceneBackdropProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      fetchPriority={priority === 'high' ? 'high' : undefined}
      loading={priority === 'high' ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
