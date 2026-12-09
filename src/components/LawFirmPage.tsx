import { useState } from "react";
import type { ReactNode } from "react";
import {
  ShieldCheck, Gavel, Users, FileSignature, Building2, Home, MessageCircle,
  MapPin, Mail, CalendarCheck, ArrowRight, ArrowLeft, ArrowUpRight, Check,
  Menu, X, Rocket, UserRound, Clock,
} from "lucide-react";

const WA = "51935791287";
const ADDRESS = "Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A, San Isidro, Lima, Perú";
const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ADDRESS);
const waLink = (msg: string): string => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const GOLD = "#C5A059";
const GRID_BG: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(197,160,89,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,160,89,0.06) 1px, transparent 1px)",
  backgroundSize: "64px 64px",
  maskImage: "radial-gradient(ellipse at 70% 30%, black 20%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 20%, transparent 75%)",
};

interface NavItem { href: string; label: string }
interface Area { icon: typeof Gavel; title: string; text: string; span: string; big?: boolean }
interface Socio { name: string; mono: string; role: string; spec: string; cab: string; years: string }

const HERO_IMG = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80";
const TICKER: string[] = ["1,236+ Proyectos y casos gestionados", "196+ Clientes corporativos y particulares", "Sede en San Isidro, Lima", "Enfoque preventivo", "Atención directa de los socios"];

const NAV: NavItem[] = [
  { href: "#inicio", label: "Inicio" },
  { href: "#areas", label: "Áreas" },
  { href: "#evaluador", label: "Evaluar caso" },
  { href: "#socios", label: "Socios" },
  { href: "#contacto", label: "Contacto" },
];

const AREAS: Area[] = [
  { icon: ShieldCheck, title: "Prevención de Contingencias Legales", text: "Evitamos que su empresa o patrimonio incurra en faltas, multas, procesos judiciales o denuncias. Revisamos su operación antes de que el riesgo se convierta en un expediente.", span: "lg:col-span-4 lg:row-span-2", big: true },
  { icon: Gavel, title: "Solución de Conflictos y Litigios", text: "Procesos civiles, administrativos, laborales, arbitrales y contenciosos.", span: "lg:col-span-2" },
  { icon: Users, title: "Recursos Humanos y Derecho Laboral", text: "SUNAFIL, Ministerio de Trabajo, despidos y beneficios sociales.", span: "lg:col-span-2" },
  { icon: FileSignature, title: "Elaboración y Revisión de Contratos", text: "Contratos comerciales, civiles, corporativos y societarios redactados a la medida de su operación.", span: "lg:col-span-3" },
  { icon: Building2, title: "Asesoría Societaria y Corporativa", text: "Constitución de empresas, gobierno corporativo y decisiones societarias con respaldo sólido.", span: "lg:col-span-3" },
  { icon: Home, title: "Saneamiento de Inmuebles y Asesoría Inmobiliaria", text: "Saneamiento físico legal, declaratorias de fábrica, independizaciones, hipotecas y compraventas.", span: "lg:col-span-2" },
];

const AREA_OPTS: string[] = ["Empresa / Societario", "Inmuebles / Junta de Propietarios", "Laboral / RR.HH.", "Contratos / Prevención", "Litigios / Otro"];
const PERFIL_OPTS: string[] = ["Persona Natural", "Empresa / Junta"];
const URG_OPTS: string[] = ["Asesoría Preventiva", "Caso Urgente"];

const SOCIOS: Socio[] = [
  { name: "Dr. J. Mendoza", mono: "JM", role: "Socio fundador", spec: "Derecho corporativo, societario e inmobiliario", cab: "CAL N.° ______", years: "__ años de trayectoria" },
  { name: "Dr. Rioja", mono: "R", role: "Socio", spec: "Derecho laboral, contratos y litigios", cab: "CAL N.° ______", years: "__ años de trayectoria" },
];

function Glow() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      style={{ background: "radial-gradient(circle, rgba(197,160,89,0.28), transparent 70%)" }}
    />
  );
}

interface ChipProps { active: boolean; onClick: () => void; children: ReactNode }
function Chip({ active, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-sm transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
        active ? "border-[#C5A059] bg-[#C5A059]/10 text-white" : "border-white/10 text-slate-300 hover:-translate-y-0.5 hover:border-[#C5A059]/50"
      }`}
    >
      {children}
      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${active ? "border-[#C5A059] bg-[#C5A059]" : "border-white/20"}`}>
        {active && <Check className="h-3 w-3 text-slate-900" />}
      </span>
    </button>
  );
}

function Evaluator() {
  const [step, setStep] = useState<number>(1);
  const [area, setArea] = useState<string>("");
  const [perfil, setPerfil] = useState<string>("");
  const [urgencia, setUrgencia] = useState<string>("");
  const [nombre, setNombre] = useState<string>("");
  const [error, setError] = useState<string>("");

  const message =
    `Hola, soy ${nombre.trim()}. Quisiera una evaluación de mi caso con Mendoza & Rioja Abogados.\n` +
    `Área: ${area}\nPerfil: ${perfil}\nTipo de atención: ${urgencia}\nLes agradezco indicarme los siguientes pasos.`;

  const next = (): void => {
    if (step === 1 && !area) return setError("Elija un área para continuar.");
    if (step === 2 && (!perfil || !urgencia)) return setError("Elija su perfil y el tipo de atención.");
    setError("");
    setStep(step + 1);
  };
  const send = (): void => {
    if (nombre.trim().length < 2) return setError("Escriba su nombre para armar el mensaje.");
    setError("");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  const titles = ["¿Sobre qué tema necesita asesoría?", "Cuéntenos quién consulta y qué tan urgente es", "Último paso: ¿cómo se llama?"];

  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-10">
      <div className="mb-8 flex items-center gap-3" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step}>
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex flex-1 items-center gap-3">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition duration-300 ${n <= step ? "border-[#C5A059] bg-[#C5A059] text-slate-900" : "border-white/20 text-slate-400"}`}>{n}</span>
            {n < 3 && <span className={`h-px flex-1 transition duration-500 ${n < step ? "bg-[#C5A059]" : "bg-white/15"}`} />}
          </div>
        ))}
      </div>

      <h3 className="font-serif text-2xl text-white sm:text-3xl">{titles[step - 1]}</h3>

      {step === 1 && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {AREA_OPTS.map((o) => <Chip key={o} active={area === o} onClick={() => setArea(o)}>{o}</Chip>)}
        </div>
      )}
      {step === 2 && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {PERFIL_OPTS.map((o) => <Chip key={o} active={perfil === o} onClick={() => setPerfil(o)}>{o}</Chip>)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {URG_OPTS.map((o) => <Chip key={o} active={urgencia === o} onClick={() => setUrgencia(o)}>{o}</Chip>)}
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="mt-6">
          <label htmlFor="nombre" className="sr-only">Su nombre</label>
          <input
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre y apellido"
            className="w-full rounded-lg border border-white/15 bg-[#080E1A] px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
          />
          <p className="mt-4 rounded-lg border border-white/10 p-4 text-sm leading-relaxed text-slate-300">
            Enviaremos: {area}, {perfil}, {urgencia}.
          </p>
        </div>
      )}

      {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button type="button" onClick={() => { setError(""); setStep(step - 1); }} className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]">
            <ArrowLeft className="h-4 w-4" /> Atrás
          </button>
        ) : <span />}
        <button
          type="button"
          onClick={step < 3 ? next : send}
          className="group inline-flex items-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3.5 font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#d6b46f] hover:shadow-[0_10px_30px_-10px_rgba(197,160,89,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {step < 3 ? <>Continuar <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></> : <><MessageCircle className="h-5 w-5" /> Enviar evaluación por WhatsApp</>}
        </button>
      </div>
    </div>
  );
}

export function LawFirmPage() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-slate-700 antialiased" style={{ scrollBehavior: "smooth" }}>
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080E1A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <img src="/logo-mr.png" alt="Mendoza & Rioja Abogados" className="h-10 w-10 rounded-full object-cover border border-[#C5A059]/50" />
            <span className="font-serif text-lg text-white">Mendoza &amp; Rioja</span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="relative text-sm text-slate-300 transition hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#C5A059] after:transition-all after:duration-300 hover:after:w-full">{n.label}</a>
            ))}
          </nav>
          <a href="#evaluador" className="hidden items-center gap-2 rounded-lg bg-[#C5A059] px-4 py-2 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#d6b46f] lg:inline-flex">
            <CalendarCheck className="h-4 w-4" /> Agendar Consulta
          </a>
          <button type="button" className="rounded-md p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-white/10 bg-[#080E1A] px-5 pb-5 lg:hidden">
            <nav className="flex flex-col" aria-label="Móvil">
              {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/5 py-3 text-slate-200">{n.label}</a>)}
            </nav>
            <a href="#evaluador" onClick={() => setOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-4 py-3 font-semibold text-slate-900">
              <CalendarCheck className="h-4 w-4" /> Agendar Consulta
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero editorial asimétrico */}
        <section id="inicio" className="relative isolate overflow-hidden bg-[#070B14] pt-28 sm:pt-36">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#070B14]">
            <img src={HERO_IMG} alt="" loading="eager" onError={(e) => { e.currentTarget.style.display = "none"; }} className="h-full w-full scale-105 object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/80 to-[#070B14]/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/60 via-transparent to-[#070B14]" />
            <div className="absolute inset-0" style={GRID_BG} />
            <div className="absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full" style={{ background: "radial-gradient(circle, rgba(197,160,89,0.16), transparent 65%)" }} />
          </div>
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-white md:text-7xl">
                El mejor litigio es el que nunca llega a ocurrir.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Asesoría preventiva, derecho corporativo y saneamiento inmobiliario para empresas, juntas de propietarios y familias de San Isidro. Su caso lo conduce un socio.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#evaluador" className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-7 py-4 font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#d6b46f] hover:shadow-[0_12px_32px_-12px_rgba(197,160,89,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  Evaluar mi caso ahora <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </a>
                <a href={waLink("Hola, quisiera una consulta con Mendoza & Rioja Abogados.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-[#C5A059] hover:text-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]">
                  <MessageCircle className="h-5 w-5" /> WhatsApp Directo
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-6">
              <div className="relative mx-auto max-w-sm rounded-t-[12rem] border border-[#C5A059]/40 bg-[#070B14]/40 px-8 backdrop-blur-md pb-10 pt-24 lg:mt-10">
                <div className="space-y-7">
                  <div>
                    <p className="font-serif text-5xl text-[#C5A059]">1,236+</p>
                    <p className="mt-1 text-sm text-slate-300">Proyectos y casos gestionados</p>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div>
                    <p className="font-serif text-5xl text-white">196+</p>
                    <p className="mt-1 text-sm text-slate-300">Clientes corporativos y particulares</p>
                  </div>
                  <div className="h-px bg-white/10" />
                  <p className="flex items-center gap-2 font-serif text-2xl text-white">
                    <MapPin className="h-5 w-5 text-[#C5A059]" /> San Isidro, Lima
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ticker editorial */}
        <div className="overflow-hidden border-y border-[#C5A059]/30 bg-[#070B14] py-4" aria-label="Datos clave del estudio">
          <style>{`@keyframes mr-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}.mr-marquee{animation:mr-marquee 32s linear infinite}@media (prefers-reduced-motion:reduce){.mr-marquee{animation:none}}`}</style>
          <div className="mr-marquee flex w-max items-center gap-10 whitespace-nowrap font-serif text-lg text-slate-300">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-10">
                {t}
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]" />
              </span>
            ))}
          </div>
        </div>

        {/* Bento de áreas */}
        <section id="areas" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="font-serif text-4xl leading-tight text-[#0F172A] sm:text-5xl lg:col-span-6">Seis frentes para proteger lo que construyó.</h2>
            <p className="self-end text-lg text-slate-600 lg:col-span-5 lg:col-start-8">Del riesgo laboral al saneamiento de un inmueble: un solo estudio, con criterio preventivo.</p>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-6">
            {AREAS.map(({ icon: Icon, title, text, span, big }, idx) => (
              <article key={title} className={`group relative overflow-hidden rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${big ? "border-[#C5A059]/40 bg-[#0B1221] text-white sm:p-10 hover:border-[#C5A059]" : "border-slate-200/80 bg-white text-[#0F172A] hover:border-[#C5A059]"} ${span}`}>
                <Glow />
                <span aria-hidden="true" className={`absolute right-5 top-3 select-none font-serif leading-none ${big ? "text-8xl text-[#C5A059]/20" : "text-6xl text-slate-300/60"}`}>{String(idx + 1).padStart(2, "0")}</span>
                <Icon className={`${big ? "h-10 w-10" : "h-7 w-7"} text-[#C5A059]`} strokeWidth={1.4} />
                <h3 className={`mt-6 max-w-[85%] font-serif ${big ? "text-3xl text-white sm:text-4xl" : "text-xl text-[#0F172A]"}`}>{title}</h3>
                <div className={`my-4 border-t ${big ? "border-white/15" : "border-slate-200/80"}`} />
                <p className={`leading-relaxed ${big ? "max-w-md text-slate-200" : "text-slate-600"}`}>{text}</p>
              </article>
            ))}

            <article className="group relative overflow-hidden rounded-2xl border border-[#C5A059]/50 bg-[#F3EEE0] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(197,160,89,0.6)] sm:p-9 lg:col-span-4" style={{ borderWidth: 1 }}>
              <Glow />
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#0F172A] sm:text-3xl">Startups, Juntas de Propietarios y Asociaciones</h3>
                  <p className="mt-3 max-w-lg text-slate-600">Atención especializada para organizaciones que necesitan orden legal sin burocracia: estatutos, actas, contratos y cumplimiento.</p>
                </div>
                <a href={waLink("Hola, represento a una startup / junta de propietarios / asociación y quisiera asesoría.")} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#1c2a4a]">
                  <Rocket className="h-4 w-4 text-[#C5A059]" /> Consultar <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Evaluador */}
        <section id="evaluador" className="relative overflow-hidden bg-[#0F172A] px-5 py-20 sm:px-8 sm:py-28">
          <div aria-hidden="true" className="absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full" style={{ background: "radial-gradient(circle, rgba(197,160,89,0.12), transparent 65%)" }} />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Evalúe su consulta legal en tres pasos.</h2>
              <p className="mt-6 max-w-md text-lg text-slate-300">Responda tres preguntas breves y su caso llegará a los socios por WhatsApp, ya clasificado por área y urgencia.</p>
            </div>
            <div className="lg:col-span-7"><Evaluator /></div>
          </div>
        </section>

        {/* Socios */}
        <section id="socios" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#0F172A] sm:text-5xl">Respaldo directo de nuestros socios.</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SOCIOS.map((s) => (
              <article key={s.name} className="group grid grid-cols-[auto_1fr_auto] items-stretch overflow-hidden rounded-xl border border-slate-200/80 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#C5A059] hover:shadow-2xl">
                <div className="flex w-20 items-center justify-center bg-[#0B1221] sm:w-28">
                  <span className="font-serif text-4xl tracking-tight text-[#C5A059] sm:text-5xl">{s.mono}</span>
                </div>
                <div className="flex flex-col justify-center p-5 sm:p-7">
                  <p className="text-sm font-medium text-[#8A6D2F]">{s.role}</p>
                  <h3 className="mt-1 font-serif text-2xl text-[#0F172A] sm:text-3xl">{s.name}</h3>
                  <div className="my-3 border-t border-slate-200/80" />
                  <p className="text-slate-600">{s.spec}</p>
                  <p className="mt-3 text-xs text-slate-500">{s.cab} &nbsp;|&nbsp; {s.years}</p>
                </div>
                <div className="m-4 hidden w-24 items-center justify-center self-center rounded-lg border border-dashed border-[#C5A059]/50 bg-[#FAF9F6] text-[#8A6D2F]/60 sm:flex sm:h-32" role="img" aria-label={`Espacio reservado para el retrato oficial de ${s.name}`}>
                  <div className="flex flex-col items-center gap-1">
                    <UserRound className="h-8 w-8" strokeWidth={1.2} />
                    <span className="text-[10px]">Retrato oficial</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Ubicación y contacto */}
        <section id="contacto" className="relative overflow-hidden bg-[#080E1A] px-5 py-20 sm:px-8 sm:py-28">
          <div aria-hidden="true" className="absolute inset-0" style={GRID_BG} />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Visítenos en San Isidro.</h2>
              <p className="mt-6 max-w-md text-lg text-slate-300">Atendemos con cita previa. Escríbanos y coordinamos el horario que le convenga.</p>
              <a href={waLink("Hola, quisiera agendar una cita en las oficinas de San Isidro.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3.5 font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#d6b46f]">
                <MessageCircle className="h-5 w-5" /> Agendar por WhatsApp
              </a>
            </div>
            <div className="rounded-2xl border border-[#C5A059]/30 bg-white/[0.03] p-7 sm:p-9 lg:col-span-6">
              <ul className="space-y-7 text-slate-200">
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <div>
                    <p className="text-white">Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A</p>
                    <p className="text-slate-400">San Isidro, Lima, Perú</p>
                    <a href={MAPS} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#C5A059] px-4 py-2 text-sm font-semibold text-[#C5A059] transition duration-300 hover:bg-[#C5A059] hover:text-slate-900">
                      Abrir en Google Maps <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <div className="space-y-1">
                    <a href="mailto:contacto@mendozariojaabogados.com" className="block break-all transition hover:text-[#C5A059]">contacto@mendozariojaabogados.com</a>
                    <a href="mailto:j.mendoza@mendozariojaabogados.com" className="block break-all transition hover:text-[#C5A059]">j.mendoza@mendozariojaabogados.com</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <p>Lunes a viernes, con cita previa</p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080E1A] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center text-sm text-slate-400 md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <img src="/logo-mr.png" alt="Mendoza & Rioja Abogados" className="h-10 w-10 rounded-full object-cover border border-[#C5A059]/50" />
            <span className="font-serif text-lg text-white">Mendoza &amp; Rioja Abogados</span>
          </div>
          <p>© {new Date().getFullYear()} Mendoza &amp; Rioja Abogados. San Isidro, Lima, Perú.</p>
          <p className="text-xs text-slate-500">Propuesta de Diseño Web · Vista Previa</p>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a href={waLink("Hola, quisiera una consulta con Mendoza & Rioja Abogados.")} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full text-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" style={{ background: GOLD }}>
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
