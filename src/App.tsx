import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroFacade } from './components/HeroFacade';
import {
  ActionCard,
  WhatsAppIcon,
  LocationPinIcon,
  GoogleOfficialIcon,
  SubtleReviewStars,
} from './components/ActionCard';
import { SkaleSignature } from './components/SkaleSignature';

const WHATSAPP_URL =
  'https://wa.me/5564996427120?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Rivecar.';
const LOCATION_URL = 'https://share.google/LkFhVERMogpatDpEc';
const GOOGLE_REVIEW_URL =
  'https://search.google.com/local/writereview?placeid=ChIJgf4yW5PcYZMRr_hD7s8DwAo';

export default function App() {
  return (
    <div className="rivecar-stage-bg relative flex min-h-[100dvh] w-full justify-center overflow-x-hidden sm:items-center sm:py-6">
      {/* Mobile-First Core Container (390x844 reference, edge-to-edge on mobile, centered showcase on desktop) */}
      <main className="safe-area-bottom relative flex min-h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-[#03141F] sm:min-h-0 sm:rounded-[30px] sm:border sm:border-[#00A8FF]/18 sm:shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85),0_0_60px_-20px_rgba(0,168,255,0.22)]">
        <AmbientBackdrop />

        <div className="relative z-10 flex flex-col">
          {/* Official Rivecar Facade + Logo + Institutional Presentation */}
          <HeroFacade />

          {/* Primary & Secondary Action Buttons */}
          <section
            aria-label="Canais de atendimento e acesso rápido"
            className="mt-6 flex w-full flex-col gap-3.5 px-5"
          >
            {/* Primary Focal CTA: WhatsApp */}
            <ActionCard
              variant="primary"
              href={WHATSAPP_URL}
              title="Agende seu atendimento"
              subtitle="Fale com nossa equipe pelo WhatsApp."
              icon={<WhatsAppIcon />}
              animationDelayClass="delay-250"
              sheenDelayClass="sheen-delay-1"
              ariaLabel="Agende seu atendimento — Fale com nossa equipe pelo WhatsApp (64) 99642-7120"
            />

            {/* Secondary Action: Location */}
            <ActionCard
              variant="secondary"
              href={LOCATION_URL}
              title="Nossa localização"
              subtitle="Saiba como chegar até nós."
              icon={<LocationPinIcon />}
              animationDelayClass="delay-300"
              sheenDelayClass="sheen-delay-2"
            />

            {/* Secondary Action: Google Reviews */}
            <ActionCard
              variant="secondary"
              href={GOOGLE_REVIEW_URL}
              title="Avalie-nos no Google"
              subtitle="Compartilhe sua experiência com a Rivecar."
              icon={<GoogleOfficialIcon />}
              iconContainerClass="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-white/20 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-200 group-hover:border-[#00A8FF]/50 group-hover:bg-white/[0.18]"
              rightAccent={<SubtleReviewStars />}
              animationDelayClass="delay-350"
              sheenDelayClass="sheen-delay-3"
            />
          </section>
        </div>

        {/* Bottom Institutional Signature Card — Skale Marketing */}
        <div className="relative z-10">
          <SkaleSignature />
        </div>
      </main>
    </div>
  );
}
