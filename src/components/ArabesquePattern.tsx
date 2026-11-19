"use client";

export default function ArabesquePattern({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.16">
        {/* Outer quatrefoil tile grid */}
        <circle cx="120" cy="120" r="96" />
        <circle cx="120" cy="120" r="64" />
        <circle cx="120" cy="120" r="28" />
        {/* 8-point floral petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 120 120)`}>
            <path d="M120 24 C138 56, 138 86, 120 120 C102 86, 102 56, 120 24 Z" />
            <path d="M120 56 C130 74, 130 98, 120 112 C110 98, 110 74, 120 56 Z" />
            <circle cx="120" cy="36" r="6" />
          </g>
        ))}
        {/* Corner rosette echoes */}
        <circle cx="0" cy="0" r="42" />
        <circle cx="240" cy="0" r="42" />
        <circle cx="0" cy="240" r="42" />
        <circle cx="240" cy="240" r="42" />
        <path d="M0 0 L42 42 M240 0 L198 42 M0 240 L42 198 M240 240 L198 198" />
      </g>
    </svg>
  );
}
