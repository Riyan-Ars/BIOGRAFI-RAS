import React from 'react';

export function TechLogo({ id, size = 38 }) {
  const key = (id || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (key) {
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="5.4" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="2.8" fill="none">
            <ellipse cx="32" cy="32" rx="24" ry="9.5" />
            <ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(60 32 32)" />
            <ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(120 32 32)" />
          </g>
        </svg>
      );
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect x="8" y="8" width="48" height="48" rx="8" fill="#F7DF1E" />
          <path
            d="M28.5 44.5c0 4.2-2.4 6.2-6 6.2-3.2 0-5.1-1.6-6-3.7l3.7-2.2c.7 1.3 1.4 2.2 2.7 2.2 1.4 0 2.2-.6 2.2-2.7V28h4.4v16.5zm14.2 6.2c-3.9 0-6.5-1.9-7.7-4.4l3.7-2.1c1 1.6 2.2 2.8 4.4 2.8 1.9 0 3.1-.9 3.1-2.2 0-1.5-1.2-2.1-3.4-3l-1.2-.5c-3.4-1.5-5.7-3.3-5.7-7.1 0-3.5 2.7-6.2 6.9-6.2 3 0 5.2 1 6.7 3.8l-3.6 2.3c-.8-1.4-1.7-2-3.1-2-1.4 0-2.3.9-2.3 2 0 1.4.9 2 3 2.9l1.2.5c4 1.7 6.3 3.5 6.3 7.4 0 4.3-3.4 6.6-8.3 6.6z"
            fill="#111827"
          />
        </svg>
      );
    case 'html5':
    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M12 8h40l-3.6 41L32 54l-16.4-5L12 8z" fill="#E34F26" />
          <path d="M32 50.5l13.2-4L48.3 12H32v38.5z" fill="#EF652A" />
          <path
            d="M32 26h-7.2l-.5-5.5H32V15H18.8l1.4 16.2H32V26zm0 14.3l-6.1-1.7-.4-4.4H20l.8 8.8L32 46v-5.7z"
            fill="#EBEBEB"
          />
          <path
            d="M32 26v5.2h6.6l-.6 6.8-6 1.6v5.7l11.2-3.1 1.5-16.2H32zm0-11v5.5h13.7l.5-5.5H32z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css3':
    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M12 8h40l-3.6 41L32 54l-16.4-5L12 8z" fill="#1572B6" />
          <path d="M32 50.5l13.2-4L48.3 12H32v38.5z" fill="#33A9DC" />
          <path
            d="M32 25.8h7.1l.5-5.3H32V15h13.5l-1.4 16H32v-5.2zm0 14.5l6-1.6.6-6.5h5.4l-1 10.9L32 46.2v-5.9z"
            fill="#FFFFFF"
          />
          <path
            d="M32 25.8V31H20.3l-.5-5.2H32zm-6.4 8.4l.4 4.5 6 1.6v5.9l-11.1-3.1-.7-8.9h5.4zM32 15v5.5H19l-.5-5.5H32z"
            fill="#EBEBEB"
          />
        </svg>
      );
    case 'threejs':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <polygon
            points="14,10 52,21 24,54"
            stroke="#F8FAFC"
            strokeWidth="2.8"
            fill="rgba(96,165,250,0.14)"
          />
          <polygon points="33,15.5 19,32 38,37.5" stroke="#60A5FA" strokeWidth="2.2" fill="none" />
          <polygon points="26,23.8 35.5,26.5 28.5,34.8" stroke="#93C5FD" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M31.6 10c-10.2 0-9.6 4.4-9.6 4.4v4.6h9.8v1.5H18.2S11 19.7 11 29.9c0 10.2 6.3 9.8 6.3 9.8h3.7v-4.8s-.2-6.3 6.2-6.3h10.5s5.9.1 5.9-5.7v-9.4S44.5 10 31.6 10zm-5.6 3.3a1.9 1.9 0 110 3.8 1.9 1.9 0 010-3.8z"
            fill="#3776AB"
          />
          <path
            d="M32.4 54c10.2 0 9.6-4.4 9.6-4.4V45h-9.8v-1.5h13.6S53 44.3 53 34.1c0-10.2-6.3-9.8-6.3-9.8H43v4.8s.2 6.3-6.2 6.3H26.3s-5.9-.1-5.9 5.7v9.4S19.5 54 32.4 54zm5.6-3.3a1.9 1.9 0 110-3.8 1.9 1.9 0 010 3.8z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'php':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="32" rx="26" ry="15" fill="#777BB4" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontStyle="italic"
          >
            php
          </text>
        </svg>
      );
    case 'mysql':
    case 'sqlite':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="17" rx="18" ry="7" fill="#00758F" stroke="#38BDF8" strokeWidth="2.2" />
          <path
            d="M14 17v14c0 3.9 8.1 7 18 7s18-3.1 18-7V17"
            stroke="#38BDF8"
            strokeWidth="2.4"
            fill="rgba(0,117,143,0.45)"
          />
          <path
            d="M14 31v15c0 3.9 8.1 7 18 7s18-3.1 18-7V31"
            stroke="#F29111"
            strokeWidth="2.4"
            fill="rgba(242,145,17,0.22)"
          />
        </svg>
      );
    case 'figma':
    case 'uiux':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M24 10h8v14h-8a7 7 0 010-14z" fill="#F24E1E" />
          <path d="M32 10h8a7 7 0 010 14h-8V10z" fill="#FF7262" />
          <path d="M32 24h8a7 7 0 010 14h-8V24z" fill="#1ABCFE" />
          <path d="M24 24h8v14h-8a7 7 0 010-14z" fill="#A259FF" />
          <path d="M24 38h8v7a7 7 0 11-8-7z" fill="#0ACF83" />
        </svg>
      );
    case 'procreate':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="procGrad" x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <rect x="9" y="9" width="46" height="46" rx="13" fill="#0F172A" stroke="rgba(255,255,255,0.12)" />
          <path
            d="M18 46c8-2 15-7 21-15 5-6.5 7-13 8-16-4 1-11 4-17 10-7 6.8-10 14-12 21z"
            fill="url(#procGrad)"
          />
        </svg>
      );
    case 'lightroom':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect x="8" y="8" width="48" height="48" rx="10" fill="#001E36" stroke="#31A8FF" strokeWidth="2.4" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="22"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Lr
          </text>
        </svg>
      );
    case 'linux':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="36" rx="14" ry="17" fill="#1E293B" stroke="#F8FAFC" strokeWidth="2" />
          <ellipse cx="32" cy="38" rx="9" ry="12" fill="#F8FAFC" />
          <circle cx="32" cy="20" r="10" fill="#1E293B" />
          <circle cx="28.5" cy="18.5" r="2.1" fill="#FFFFFF" />
          <circle cx="35.5" cy="18.5" r="2.1" fill="#FFFFFF" />
          <polygon points="32,21 27,24.5 37,24.5" fill="#FCC624" />
          <ellipse cx="24" cy="52" rx="5.5" ry="2.8" fill="#FCC624" />
          <ellipse cx="40" cy="52" rx="5.5" ry="2.8" fill="#FCC624" />
        </svg>
      );
    case 'cisco':
    case 'packettracer':
    case 'ospf':
    case 'vlan':
    case 'networking':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <g stroke="#1BA0D7" strokeWidth="3.6" strokeLinecap="round">
            <line x1="14" y1="28" x2="14" y2="36" />
            <line x1="21" y1="21" x2="21" y2="36" />
            <line x1="28" y1="15" x2="28" y2="36" />
            <line x1="36" y1="15" x2="36" y2="36" />
            <line x1="43" y1="21" x2="43" y2="36" />
            <line x1="50" y1="28" x2="50" y2="36" />
          </g>
          <text
            x="32"
            y="49"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="11"
            fontWeight="800"
            fontFamily="Space Grotesk, sans-serif"
            letterSpacing="1.5"
          >
            CISCO
          </text>
        </svg>
      );
    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect
            x="32"
            y="8"
            width="34"
            height="34"
            rx="5"
            transform="rotate(45 32 8)"
            fill="#F05032"
          />
          <path d="M25 19l15 15M32 26v14" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="26" r="3.2" fill="#FFFFFF" />
          <circle cx="40" cy="34" r="3.2" fill="#FFFFFF" />
          <circle cx="32" cy="40" r="3.2" fill="#FFFFFF" />
        </svg>
      );
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#F8FAFC">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'vite':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="viteBlue" x1="10" y1="12" x2="48" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
          </defs>
          <path d="M54 14L33 54c-.8 1.5-3 1.5-3.8 0L10 14c-.9-1.7.6-3.6 2.5-3.3L32 14.2l19.5-3.5c1.9-.3 3.4 1.6 2.5 3.3z" fill="url(#viteBlue)" />
          <path d="M40 10L26 32h9l-4 15 15-23h-9l3-14z" fill="#FFEA83" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <rect x="10" y="10" width="44" height="44" rx="11" fill="rgba(59,130,246,0.18)" stroke="#60A5FA" strokeWidth="2.2" />
          <path d="M25 24l-8 8 8 8M39 24l8 8-8 8M34 21l-4 22" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
