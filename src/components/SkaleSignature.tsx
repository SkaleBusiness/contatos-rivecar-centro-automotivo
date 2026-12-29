import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const SKALE_LOGO_SRC =
  '/assets/aistudio/logomarca_skale_ef9afbc7.png';
const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

export function SkaleSignature() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="animate-fade-up delay-400 mt-8 w-full px-5 pb-6">
      <a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — Clique aqui e acesse nosso Instagram"
        className="skale-card-surface group relative block w-full overflow-hidden rounded-[18px] border border-white/12 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#C20100]/55 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C20100] focus-visible:ring-offset-2 focus-visible:ring-offset-[#03141F]"
      >
        {/* Subtle top crimson accent light filament along right edge */}
        <div
          aria-hidden="true"
          className="skale-top-filament pointer-events-none absolute inset-x-0 top-0 h-px"
        />

        {/* Discreet institutional Skale red ambient glow behind logo */}
        <div
          aria-hidden="true"
          className="skale-red-glow pointer-events-none absolute -right-6 top-1/2 h-24 w-36 -translate-y-1/2 rounded-full opacity-75 blur-[30px] transition-opacity duration-200 group-hover:opacity-100"
        />

        {/* Gentle horizontal specular reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
        >
          <div className="animate-card-sheen skale-sheen sheen-delay-4 absolute inset-y-0 left-0 w-[28%]" />
        </div>

        {/* Horizontal 3-Zone Signature Composition */}
        <div className="relative z-10 flex min-h-[82px] w-full items-center justify-between gap-3.5 px-4 py-3.5">
          {/* Left Copy */}
          <div className="min-w-0 flex-1 text-left">
            <p className="text-[11px] leading-[1.35] font-normal text-[#C2D8E8]/85">
              Gestão de Tráfego Pago e Marketing por
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] leading-[1.3] font-semibold text-white">
              <span>Clique aqui e acesse nosso Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#E53935] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </p>
          </div>

          {/* Center Elegant Thin Vertical Divider */}
          <div
            aria-hidden="true"
            className="skale-divider h-11 w-px shrink-0"
          />

          {/* Right Official Skale Marketing Logo — Large, Crisp & Legible */}
          <div className="flex h-[44px] w-[118px] shrink-0 items-center justify-center overflow-hidden sm:w-[126px]">
            {!logoError ? (
              <img
                src={SKALE_LOGO_SRC}
                alt="Skale Marketing"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setLogoError(true)}
                className="h-auto w-[148px] max-w-none object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:w-[158px]"
              />
            ) : (
              <span className="text-base font-bold tracking-wider text-white">
                SKALE
              </span>
            )}
          </div>
        </div>
      </a>
    </footer>
  );
}
