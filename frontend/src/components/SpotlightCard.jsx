import { useRef } from 'react';

/**
 * Panel con brillo radial que sigue el cursor al estilo Linear sin re-renderizados en React.
 */
export default function SpotlightCard({
  variant = 'light',
  className = '',
  children,
}) {
  const containerRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const overlayClass = variant === 'dark' ? 'spotlight-dark' : 'spotlight-light';

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className={`group relative ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${overlayClass}`}
      />
      {children}
    </div>
  );
}
