const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowRight = () => <svg {...base}><path d="M4 12h16M14 6l6 6-6 6" /></svg>;
export const ArrowLeft = () => <svg {...base}><path d="M20 12H4M10 6l-6 6 6 6" /></svg>;
export const ArrowDown = () => <svg {...base}><path d="M12 4v16M6 14l6 6 6-6" /></svg>;
export const ChevronDown = () => <svg {...base}><path d="m6 9.500 6 6 6-6" /></svg>;
export const MenuIcon = () => <svg {...base}><path d="M3 8h18M3 16h18" /></svg>;
export const Globe = () => <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18" /></svg>;
export const CloseIcon = () => <svg {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>;
export const Speech = () => <svg {...base}><path d="M4 5h16v11h-9l-5 4v-4H4z" /><path d="M8 9h8M8 12h5" /></svg>;
export const Bed = () => <svg {...base}><path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3H9v6" /><circle cx="6" cy="11.500" r="1.500" /></svg>;
export const Vehicle = () => <svg {...base}><path d="M3 16V7h11l5 5h2v4h-2M15 16H9M5 16H3M14 7v5h5" /><circle cx="7" cy="16.500" r="2" /><circle cx="17" cy="16.500" r="2" /></svg>;
export const Route = () => <svg {...base}><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7" /></svg>;
export const Quote = () => <svg {...base}><path d="M10 7H5v6h5zM10 13c0 2.500-1.500 4-4 4.500M19 7h-5v6h5zM19 13c0 2.500-1.500 4-4 4.500" /></svg>;
/** Ridge line under a dzong roof. Marks a photo that has not arrived yet. */
export const Mark = () => (
  <svg viewBox="0 0 36 25" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
    <path d="M1.5 23.5 12 9l5 6.5L23.5 6 34.500 23.500" /><path d="M18.500 5.500c2.500 0 4-1.400 5-4 1 2.600 2.500 4 5 4" />
  </svg>
);
