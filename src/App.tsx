import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Research from "./components/Research";
import Ecosystem from "./components/Ecosystem";
import Schools from "./components/Schools";
import OpenData from "./components/OpenData";
import Footer from "./components/Footer";
import ChatbotWidget from "./components/ChatbotWidget";
import { CookieBanner, DashboardModal, DownloadModal, LegalModals, type LegalTab } from "./components/Overlays";
import { FlaskConical, HeartPulse, Users, Database, ShieldCheck, Gamepad2, ArrowRight } from "lucide-react";

function Marquee() {
  const items = [
    { icon: FlaskConical, t: "Rigor científico TGMD-3" },
    { icon: HeartPulse, t: "60 min/día objetivo OMS" },
    { icon: Gamepad2, t: "Gamificación sin castigo" },
    { icon: Users, t: "12 centros en muestra piloto" },
    { icon: Database, t: "Open Data agregado CC BY 4.0" },
    { icon: ShieldCheck, t: "RGPD Kids · Cero anuncios" },
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-stone-line bg-cream/60 py-3.5" aria-hidden>
      <div className="flex w-max animate-marquee gap-3 pr-3">
        {row.map((it, i) => (
          <span key={i} className="flex shrink-0 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[12.5px] font-semibold text-ink/80">
            <it.icon className="h-4 w-4 text-emerald-glow" /> {it.t}
          </span>
        ))}
      </div>
    </div>
  );
}

function PhotoBand() {
  return (
    <section aria-label="El movimiento en la escuela" className="relative mx-auto max-w-7xl px-5 md:px-8 pb-4">
      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <figure className="group relative overflow-hidden rounded-[28px] border border-ink/10 shadow-card">
          <img
            src="https://images.pexels.com/photos/8926889/pexels-photo-8926889.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
            alt="Niños jugando en barras del patio escolar"
            loading="lazy"
            className="aspect-[16/10] md:aspect-[16/8.5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <figcaption className="absolute bottom-0 p-6 md:p-8 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-pop">Patio · Recreo activo</p>
            <p className="font-display mt-1.5 max-w-md text-xl md:text-2xl font-bold leading-tight">“El mejor laboratorio motor es el patio. Nosotros solo le ponemos datos.”</p>
          </figcaption>
        </figure>
        <div className="grid gap-4">
          <figure className="group relative overflow-hidden rounded-[28px] border border-ink/10 shadow-card">
            <img
              src="https://images.pexels.com/photos/8430351/pexels-photo-8430351.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Niños saltando en pabellón deportivo"
              loading="lazy"
              className="aspect-[16/9] md:aspect-auto md:h-[218px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <figcaption className="absolute bottom-0 p-5 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-pop">Salto · Potencia</p>
              <p className="font-display text-lg font-bold">Jugar es entrenar sin darse cuenta</p>
            </figcaption>
          </figure>
          <a href="#colegios" className="group flex items-center justify-between rounded-[28px] bg-lime-pop p-6 text-ink shadow-card transition hover:-translate-y-0.5 hover:shadow-soft">
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">Muestra abierta 2026</span>
              <span className="font-display mt-1 block text-xl font-extrabold leading-tight">¿Medimos juntos el patio de tu cole?</span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-lime-pop transition-transform group-hover:translate-x-1"><ArrowRight className="h-5 w-5" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [legal, setLegal] = useState<LegalTab>(null);
  const [dashboard, setDashboard] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadTool, setDownloadTool] = useState<string | null>(null);
  const [chatSignal, setChatSignal] = useState(0);

  const openDownload = (tool?: string) => {
    setDownloadTool(tool ?? null);
    setDownloadOpen(true);
  };

  return (
    <div id="contenido" className="min-h-screen bg-paper text-ink antialiased">
      <Header onDashboard={() => setDashboard(true)} />
      <main>
        <Hero onDownload={() => setDashboard(true)} />
        <Marquee />
        <Research />
        <PhotoBand />
        <Ecosystem
          onDownload={openDownload}
          onDashboard={() => setDashboard(true)}
          onChat={() => setChatSignal((s) => s + 1)}
        />
        <Schools />
        <OpenData />
      </main>
      <Footer onLegal={(t) => setLegal(t)} />

      <ChatbotWidget signal={chatSignal} />
      <LegalModals tab={legal} onClose={() => setLegal(null)} />
      <CookieBanner onOpenLegal={() => setLegal("cookies")} />
      <DashboardModal open={dashboard} onClose={() => setDashboard(false)} />
      <DownloadModal
        open={downloadOpen}
        tool={downloadTool}
        onClose={() => setDownloadOpen(false)}
        onOpenDashboard={() => {
          setDownloadOpen(false);
          setDashboard(true);
        }}
      />
    </div>
  );
}
