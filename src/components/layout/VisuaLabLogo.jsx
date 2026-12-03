import React from 'react';

export default function VisuaLabLogo({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo VisuaLab"
    >
      <defs>
        <linearGradient
          id="vlLogoBgGrad"
          x1="6"
          y1="4"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#091326" />
          <stop offset="55%" stopColor="#102549" />
          <stop offset="100%" stopColor="#173b73" />
        </linearGradient>
        <linearGradient
          id="vlLogoLeft"
          x1="12"
          y1="28"
          x2="23"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient
          id="vlLogoMid"
          x1="23"
          y1="48"
          x2="34"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
        <linearGradient
          id="vlLogoRight"
          x1="42"
          y1="12"
          x2="52"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#vlLogoBgGrad)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="14.25"
        stroke="#38bdf8"
        strokeOpacity="0.32"
        strokeWidth="1.5"
      />

      <path
        d="M12 48H52"
        stroke="#38bdf8"
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* V kiri (pendek) */}
      <path
        d="M12.5 29L22.5 47"
        stroke="url(#vlLogoLeft)"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* V kanan (sedang) */}
      <path
        d="M22.5 47L33 20.5"
        stroke="url(#vlLogoMid)"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* L vertikal (paling tinggi) + kaki L */}
      <path
        d="M41.5 13V47H52"
        stroke="url(#vlLogoRight)"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="41.5" cy="13" r="2.2" fill="#e0f2fe" />
    </svg>
  );
}
