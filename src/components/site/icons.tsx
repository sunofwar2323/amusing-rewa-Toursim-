const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowRight = () => <svg {...base}><path d="M4 12h16M14 6l6 6-6 6" /></svg>;
export const ArrowLeft = () => <svg {...base}><path d="M20 12H4M10 6l-6 6 6 6" /></svg>;
export const ArrowDown = () => <svg {...base}><path d="M12 4v16M6 14l6 6 6-6" /></svg>;
export const MenuIcon = () => <svg {...base}><path d="M3 8h18M3 16h18" /></svg>;
export const Globe = () => <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18" /></svg>;
export const CloseIcon = () => <svg {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>;
/** Ridge line under a dzong roof. A stand-in until the company logo is supplied. */
export const Mark = () => (
  <svg viewBox="0 0 36 25" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
    <path d="M1.5 23.5 12 9l5 6.5L23.5 6 34.500 23.500" /><path d="M18.500 5.500c2.500 0 4-1.400 5-4 1 2.600 2.500 4 5 4" />
  </svg>
);
