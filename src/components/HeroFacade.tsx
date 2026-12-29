import { useState } from 'react';

const FACADE_SRC =
  '/assets/aistudio/Centro_Automotivo_Bosch_com_BMW_Branco_781be71f.png';
const RIVECAR_LOGO_SRC =
  '/assets/aistudio/logomarca_rivecar_fb8159ce.png';

export function HeroFacade() {
  const [facadeError, setFacadeError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="relative w-full">
      {/* Official Rivecar Facade Photography with seamless progressive CSS mask-image fade */}
      <div className="relative h-[306px] w-full overflow-hidden">
        <div className="facade-mask animate-hero-reveal relative h-full w-full">
          {!facadeError ? (
            <img
              src={FACADE_SRC}
              alt="Fachada oficial da Rivecar Centro Automotivo Bosch Car Service em Rio Verde – GO"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              onError={() => setFacadeError(true)}
              className="h-full w-full object-cover object-[50%_58%]"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-b from-[#043959] via-[#032A43] to-[#03141F]" />
          )}

          {/* Subtle top atmospheric vignette harmonizing daylight sky with deep automotive blue */}
          <div
            aria-hidden="true"
            className="facade-top-vignette pointer-events-none absolute inset-x-0 top-0 h-24"
          />

          {/* Subtle cool institutional blue ambient tint blending edges seamlessly */}
          <div
            aria-hidden="true"
            className="facade-edge-blend pointer-events-none absolute inset-0"
          />
        </div>
      </div>

      {/* Harmonic Brand Lockup positioned over the transparent lower transition of the facade */}
      <div className="relative z-10 -mt-[62px] flex flex-col items-center px-5 text-center">
        {/* Backlit LED blue aura behind official Rivecar logo */}
        <div
          aria-hidden="true"
          className="logo-led-aura pointer-events-none absolute -top-4 left-1/2 h-24 w-[280px] -translate-x-1/2 rounded-full blur-[34px]"
        />

        {/* Official Rivecar Logo preserved integrally */}
        <div className="animate-fade-up delay-100 relative flex h-[74px] w-full max-w-[286px] items-center justify-center">
          {!logoError ? (
            <img
              src={RIVECAR_LOGO_SRC}
              alt="Logomarca oficial RIVECAR — Centro Automotivo"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              onError={() => setLogoError(true)}
              className="h-auto w-[262px] max-w-full object-contain drop-shadow-[0_6px_22px_rgba(0,168,255,0.28)]"
            />
          ) : (
            <span className="text-2xl font-bold tracking-[0.06em] text-white">
              RIVECAR
            </span>
          )}
        </div>

        {/* Automotive DRL-inspired precision horizontal LED light signature */}
        <div
          aria-hidden="true"
          className="animate-fade-up delay-150 drl-signature-bar relative mt-2.5 mb-3.5 h-[2px] w-full max-w-[250px] overflow-hidden rounded-full"
        >
          <div className="animate-led-beam drl-signature-pulse h-full w-1/2" />
        </div>

        {/* Institutional Presentation — Compact, Impactful, High Contrast */}
        <div className="animate-fade-up delay-200 flex flex-col items-center">
          <h1 className="text-[15.5px] font-semibold tracking-[0.03em] text-white text-balance">
            RIVECAR — Centro Automotivo
          </h1>

          <p className="mt-1.5 max-w-[300px] text-[14px] leading-[1.45] font-normal tracking-[0.005em] text-[#D2E8F8]/90 text-balance">
            Tecnologia, precisão e confiança em cada serviço.
          </p>

          <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[12px] font-medium tracking-[0.08em] text-[#7BD2FF]">
            <span
              aria-hidden="true"
              className="h-px w-5 bg-gradient-to-r from-transparent to-[#00A8FF]/70"
            />
            <span>Rio Verde – GO</span>
            <span
              aria-hidden="true"
              className="h-px w-5 bg-gradient-to-l from-transparent to-[#00A8FF]/70"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
