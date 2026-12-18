const socialPlatforms = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/pscohandle/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.6" cy="6.7" r="1.2" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/pscohandle/home/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8.5H2V22h3V8.5ZM3.5 2A1.75 1.75 0 1 0 3.5 5.5 1.75 1.75 0 0 0 3.5 2ZM22 14.2c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-3.9 2V8.5h-3V22h3v-7.1c0-1.9.4-3.8 2.8-3.8s2.4 2.2 2.4 3.9V22h3.1l.7-7.8Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/psco.official",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.3-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v1.8H7.7v2.8h2.6V21h3.2Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/PSCOhandle",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@PSCO",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`.trim()} aria-label="PSCO social media">
      {socialPlatforms.map((platform) => (
        <a
          href={platform.href}
          key={platform.label}
          aria-label={`PSCO on ${platform.label}`}
          title={platform.label}
        >
          {platform.icon}
        </a>
      ))}
    </div>
  );
}
