import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface ActionCardProps {
  href: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  variant?: 'primary' | 'secondary';
  iconContainerClass?: string;
  rightAccent?: ReactNode;
  animationDelayClass?: string;
  sheenDelayClass?: string;
  ariaLabel?: string;
}

export function ActionCard({
  href,
  title,
  subtitle,
  icon,
  variant = 'secondary',
  iconContainerClass,
  rightAccent,
  animationDelayClass = 'delay-250',
  sheenDelayClass = 'sheen-delay-1',
  ariaLabel,
}: ActionCardProps) {
  const isPrimary = variant === 'primary';

  if (isPrimary) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel ?? `${title} — ${subtitle}`}
        className={`animate-fade-up ${animationDelayClass} cta-primary-shadow group relative block w-full rounded-[18px] p-[1.5px] transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#03141F]`}
      >
        {/* Rotating LED luminous border reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
        >
          <div className="animate-border-orbit cta-primary-orbit absolute -inset-[120%] opacity-90" />
        </div>

        {/* Inner Glassmorphism & Institutional LED Blue Surface */}
        <div className="cta-primary-surface relative flex min-h-[82px] w-full items-center gap-3.5 overflow-hidden rounded-[16.5px] px-4 py-3.5 backdrop-blur-xl transition-colors duration-200">
          {/* Ambient radial highlight inside primary button */}
          <div
            aria-hidden="true"
            className="cta-primary-glow pointer-events-none absolute -top-10 left-8 h-28 w-44 rounded-full blur-2xl"
          />

          {/* Smooth gliding glass specular reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16.5px]"
          >
            <div
              className={`animate-card-sheen cta-primary-sheen ${sheenDelayClass} absolute inset-y-0 left-0 w-[34%]`}
            />
          </div>

          {/* Icon Container */}
          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[13px] border border-white/25 bg-white/12 text-white shadow-[0_0_20px_rgba(0,168,255,0.35)] transition-transform duration-200 group-hover:scale-[1.04]">
            {icon}
          </div>

          {/* Title & Subtitle */}
          <div className="relative z-10 min-w-0 flex-1 text-left">
            <div className="text-[16.5px] font-semibold leading-tight tracking-[-0.01em] text-white">
              {title}
            </div>
            <div className="mt-0.5 text-[12.5px] leading-[1.35] font-normal text-[#D4EFFF]">
              {subtitle}
            </div>
          </div>

          {/* Interactive Disclosure Affordance */}
          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-transform duration-200 group-hover:translate-x-0.5">
            <ChevronRight className="h-4 w-4 stroke-[2.25]" />
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${title} — ${subtitle}`}
      className={`animate-fade-up ${animationDelayClass} cta-secondary-shadow group relative block w-full overflow-hidden rounded-[16px] border border-[#00A8FF]/22 bg-[#043959]/42 backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#00A8FF]/50 hover:bg-[#043959]/58 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#03141F]`}
    >
      {/* Delicate top LED reflection line */}
      <div
        aria-hidden="true"
        className="cta-secondary-top-edge pointer-events-none absolute inset-x-5 top-0 h-px"
      />

      {/* Smooth gliding sheen across glass card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]"
      >
        <div
          className={`animate-card-sheen cta-secondary-sheen ${sheenDelayClass} absolute inset-y-0 left-0 w-[30%]`}
        />
      </div>

      <div className="relative z-10 flex min-h-[72px] w-full items-center gap-3.5 px-4 py-3">
        {/* Icon Housing */}
        <div
          className={
            iconContainerClass ??
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#00A8FF]/22 bg-[#032A43]/85 text-[#52C6FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-200 group-hover:border-[#00A8FF]/45 group-hover:text-white'
          }
        >
          {icon}
        </div>

        {/* Title & Subtitle */}
        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-2">
            <span className="truncate text-[15px] font-semibold leading-tight tracking-[-0.005em] text-white">
              {title}
            </span>
            {rightAccent}
          </div>
          <div className="mt-0.5 text-[12.5px] leading-[1.35] font-normal text-[#B0D2E8]/90">
            {subtitle}
          </div>
        </div>

        {/* Right Chevron */}
        <ChevronRight className="h-4 w-4 shrink-0 text-[#6BC5F8]/75 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
      </div>
    </a>
  );
}

/* Precision minimalist vector icons for WhatsApp, Location, and Official Google G + 5 Stars */
export function WhatsAppIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.87 9.87 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LocationPinIcon() {
  return (
    <svg
      className="h-[22px] w-[22px]"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 21.25C12 21.25 18.75 15.12 18.75 9.75C18.75 6.02208 15.7279 3 12 3C8.27208 3 5.25 6.02208 5.25 9.75C5.25 15.12 12 21.25 12 21.25Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="9.75"
        r="2.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function GoogleOfficialIcon() {
  return (
    <svg
      className="h-[21px] w-[21px]"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09a6.97 6.97 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function SubtleReviewStars() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center gap-[2px] text-[#FBBF24]/90"
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <svg
          key={index}
          className="h-[10px] w-[10px]"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.176 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
        </svg>
      ))}
    </span>
  );
}
