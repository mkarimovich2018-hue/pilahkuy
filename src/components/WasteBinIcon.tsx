'use client';

import React from 'react';

interface WasteBinIconProps {
  colorHex: string;
  isOpen?: boolean;
  className?: string;
}

/**
 * Ikon wadah sampah dengan animasi tutup terbuka saat jenis sampah cocok/dipilih.
 */
export function WasteBinIcon({ colorHex, isOpen = false, className = 'w-11 h-12' }: WasteBinIconProps) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tutup wadah (berputar saat terbuka) */}
      <g className={`bin-lid ${isOpen ? 'bin-lid-open' : ''}`}>
        <rect x="24" y="8" width="16" height="5" rx="2.5" fill={colorHex} opacity="0.9" />
        <rect x="10" y="13" width="44" height="7" rx="3.5" fill={colorHex} />
        <rect x="12" y="14" width="40" height="2" rx="1" fill="#FFFFFF" opacity="0.28" />
      </g>

      {/* Badan wadah */}
      <path
        d="M14 23H50L46.5 61C46.2 64.3 43.4 66.8 40.1 66.8H23.9C20.6 66.8 17.8 64.3 17.5 61L14 23Z"
        fill={colorHex}
      />
      {/* Highlight sisi kiri */}
      <path
        d="M17.5 26H22L24 63H21.2L17.5 26Z"
        fill="#FFFFFF"
        opacity="0.18"
      />
      {/* Garis vertikal wadah */}
      <rect x="27" y="31" width="3" height="26" rx="1.5" fill="#FFFFFF" opacity="0.35" />
      <rect x="34" y="31" width="3" height="26" rx="1.5" fill="#FFFFFF" opacity="0.35" />
    </svg>
  );
}
