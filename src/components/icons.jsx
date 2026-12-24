/* ═══ Shared inline SVG icons ═══════════════════════════════════
   Ek hi jagah taake har component same style ke icons use kare.   */

export const IconArrow = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M14 5l7 7-7 7-1.4-1.4 4.6-4.6H3v-2h14.2l-4.6-4.6L14 5Z" />
  </svg>
);

export const IconExternal = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
    <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42L17.59 5H14V3ZM5 5h6V3H3v18h18v-8h-2v6H5V5Z" />
  </svg>
);

export const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
);

export const IconGitHub = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);

export const IconMail = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7 8-5H4l8 5Zm0 2.2L4 8.2V18h16V8.2l-8 5Z" />
  </svg>
);

export const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconSun = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0-5h.01L13 4a1 1 0 1 1-2 0l1-2Zm0 18h.01L13 22a1 1 0 1 1-2 0l1-2ZM2 12h.01L3 13a1 1 0 1 1-2 0l1-1Zm18 0h.01L21 13a1 1 0 1 1-2 0l1-1ZM4.2 4.2h.01L5.6 5.6a1 1 0 1 1-1.4 1.4L3 5.6l1.2-1.4Zm14.2 14.2h.01l1.4 1.4a1 1 0 1 1-1.4 1.4l-1.4-1.4 1.4-1.4ZM19.8 4.2h.01L21 5.6a1 1 0 1 1-1.4 1.4 1 1 0 0 1 0-1.4l1.2-1.4ZM5.6 18.4h.01L7 19.8a1 1 0 1 1-1.4 1.4L4.2 19.8l1.4-1.4Z" />
  </svg>
);

export const IconMoon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

/* Skill icons — clean stroke glyphs, ek hi style me */
export const SKILL_ICONS = {
  HTML: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15.5 18 21.5 12 15.5 6" />
      <polyline points="8.5 6 2.5 12 8.5 18" />
    </svg>
  ),
  CSS: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69Z" />
      <path d="M12 12.5v4.5" />
    </svg>
  ),
  "Tailwind CSS": (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 10.5c1-2.5 2.8-3.8 5.4-3.8 1.9 0 3.2 1 4 2.4.5.9.8 1.5 1 1.9.4-.7 1-1.3 1.9-1.8 1-.5 2.2-.6 3.5-.6-1 2.5-2.8 3.8-5.4 3.8-1.9 0-3.2-1-4-2.4-.5-.9-.8-1.5-1-1.9-.4.7-1 1.3-1.9 1.8-1 .5-2.2.6-3.5.6Zm0 6.4c1-2.5 2.8-3.8 5.4-3.8 1.9 0 3.2 1 4 2.4.5.9.8 1.5 1 1.9.4-.7 1-1.3 1.9-1.8 1-.5 2.2-.6 3.5-.6-1 2.5-2.8 3.8-5.4 3.8-1.9 0-3.2-1-4-2.4-.5-.9-.8-1.5-1-1.9-.4.7-1 1.3-1.9 1.8-1 .5-2.2.6-3.5.6Z" />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <text x="12" y="15.8" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif">JS</text>
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 15.5v-6.8L15 16" strokeLinecap="round" />
      <path d="M15.2 8.7v6.9" strokeLinecap="round" />
    </svg>
  ),
};
