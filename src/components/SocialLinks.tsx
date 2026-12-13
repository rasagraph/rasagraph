import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

interface SocialLinksProps {
  variant?: 'icon' | 'labeled';
  className?: string;
}

export function SocialLinks({
  variant = 'icon',
  className = '',
}: SocialLinksProps) {
  const links = [
    {
      name: 'Instagram',
      href: STUDIO_INFO.socials.instagram,
      handle: STUDIO_INFO.socials.handle,
      Icon: InstagramIcon,
    },
    {
      name: 'TikTok',
      href: STUDIO_INFO.socials.tiktok,
      handle: STUDIO_INFO.socials.handle,
      Icon: TikTokIcon,
    },
  ];

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        {links.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`RASAGRAPH on ${name}`}
            title={`${name} (${STUDIO_INFO.socials.handle})`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-neutral-800 bg-[#0A0A0A] text-neutral-300 hover:text-white hover:border-white transition-colors"
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map(({ name, href, handle, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 hover:border-white hover:text-white transition-colors"
        >
          <Icon className="w-4 h-4 text-white shrink-0" />
          <span className="font-medium">{name}</span>
          <span className="text-xs text-neutral-400 font-mono">{handle}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
