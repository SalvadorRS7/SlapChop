export default function SlapChopLogo({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Tabla de picar */}
      <rect
        x="6"
        y="22"
        width="36"
        height="21"
        rx="6"
        fill="#E85D3F"
      />
      <rect
        x="9"
        y="25"
        width="30"
        height="15"
        rx="4"
        fill="#FFF7F3"
        fillOpacity="0.18"
      />
      <circle cx="37" cy="27.5" r="2" fill="#FFFDF9" />

      {/* Gorro de chef simpático */}
      <path
        d="M15 22v-3.5c0-1 .8-1.8 1.8-1.8h14.4c1 0 1.8.8 1.8 1.8V22H15Z"
        fill="#FFFFFF"
        stroke="#1E1B18"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 18.2c-2.6-.5-4.3-2.9-3.7-5.5.6-2.4 2.9-4 5.3-3.5 1.1-2.5 3.6-4.2 6.5-4.2 2.9 0 5.4 1.7 6.5 4.2 2.4-.5 4.7 1.1 5.3 3.5.6 2.6-1.1 5-3.7 5.5"
        fill="#FFFFFF"
        stroke="#1E1B18"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Llaves de código { } en la tabla */}
      <path
        d="M20.5 28.5c-1.1 0-1.5.6-1.5 1.5v1.3c0 .6-.4 1-.9 1.2.5.2.9.6.9 1.2V35c0 .9.4 1.5 1.5 1.5"
        stroke="#FFFDF9"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 28.5c1.1 0 1.5.6 1.5 1.5v1.3c0 .6.4 1 .9 1.2-.5.2-.9.6-.9 1.2V35c0 .9-.4 1.5-1.5 1.5"
        stroke="#FFFDF9"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Destello azafrán */}
      <path
        d="M39 10l.9 2.1L42 13l-2.1.9L39 16l-.9-2.1L36 13l2.1-.9L39 10Z"
        fill="#F59E0B"
      />
    </svg>
  );
}
