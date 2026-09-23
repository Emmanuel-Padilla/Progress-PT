export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.5 22v-8.4h2.82l.42-3.28h-3.24V8.2c0-.95.26-1.6 1.63-1.6h1.74V3.68C15.87 3.6 14.85 3.5 13.65 3.5c-2.5 0-4.22 1.53-4.22 4.34v2.48H6.6v3.28h2.83V22h4.07Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.14-1.39V15.1a5.35 5.35 0 1 1-4.6-5.3v2.2a3.15 3.15 0 1 0 2.4 3.06V2h2.2a4.28 4.28 0 0 0 3.14 3.82Z" />
    </svg>
  );
}
