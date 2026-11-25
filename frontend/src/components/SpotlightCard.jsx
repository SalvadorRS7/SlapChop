import { useRef } from 'react';

/**
 * Contenedor con iluminación radial de cursor estilo Linear sin re-renderizados.
 */
export default function SpotlightCard({ className = '', children }) {
  const containerRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className={`group relative ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-obsidian pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </div>
  );
}
