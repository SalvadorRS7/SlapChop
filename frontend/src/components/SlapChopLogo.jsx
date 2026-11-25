export default function SlapChopLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="6"
        fill="#121316"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 10.5C8.4 10.5 8 11.1 8 12v2.1c0 .7-.4 1.2-1 1.4.6.2 1 .7 1 1.4V19c0 .9.4 1.5 1.5 1.5"
        stroke="#F7F8F8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 10.5c1.1 0 1.5.6 1.5 1.5v2.1c0 .7.4 1.2 1 1.4-.6.2-1 .7-1 1.4V19c0 .9-.4 1.5-1.5 1.5"
        stroke="#F7F8F8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 10.2l-3 11.6"
        stroke="#F97316"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
