import { useState } from "react";
import {
  ShieldCheck, Gavel, Users, FileSignature, Building2, Home, MessageCircle,
  MapPin, Mail, CalendarCheck, ArrowRight, ArrowLeft, Check, Menu, X,
  Landmark, Rocket, UserRound, Briefcase, Clock, ExternalLink,
} from "lucide-react";

const WA = "51935791287";
const WA_NUMBER_TXT = "+51 935 791 287";
const ADDRESS = "Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A, San Isidro, Lima, Perú";
const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ADDRESS);
const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#areas", label: "Áreas" },
  { href: "#evaluador", label: "Evaluar caso" },
  { href: "#socios", label: "Socios" },
  { href: "#contacto", label: "Contacto" },
];

const STATS = [
  { icon: Briefcase, value: "1,236+", label: "Proyectos y casos gestionados" },
  { icon: Users, value: "196+", label: "Clientes satisfechos" },
  { icon: MapPin, value: "San Isidro", label: "Sede corporativa en Lima" },
  { icon: ShieldCheck, value: "Preventivo", label: "Enfoque anticipado al riesgo" },
];

const AREAS = [
  { icon: ShieldCheck, title: "Prevención de contingencias legales", text: "Detectamos multas, procesos y denuncias antes de que afecten su patrimonio o su negocio." },
  { icon: Gavel, title: "Solución de conflictos y litigios", text: "Defensa en procesos civiles, administrativos, laborales, arbitrales y contencioso administrativos." },
  { icon: Users, title: "Recursos humanos y derecho laboral", text: "Cumplimiento ante SUNAFIL y el Ministerio de Trabajo, despidos, beneficios sociales y liquidaciones." },
  { icon: FileSignature, title: "Elaboración y revisión de contratos", text: "Contratos comerciales, civiles, corporativos y societarios redactados a la medida de su operación." },
  { icon: Building2, title: "Asesoría societaria y corporativa", text: "Constitución, gobierno corporativo y decisiones societarias con respaldo legal sólido." },
  { icon: Home, title: "Saneamiento de inmuebles e inmobiliaria", text: "Saneamiento físico legal, declaratorias de fábrica, independizaciones, hipotecas y compraventas." },
];

const AREA_OPTS = ["Empresa / Societario", "Inmuebles / Junta de Propietarios", "Laboral / RR.HH.", "Contratos / Prevención", "Litigios / Otro"];
const PERFIL_OPTS = ["Persona Natural", "Empresa / Junta"];
const URG_OPTS = ["Asesoría Preventiva", "Caso Urgente"];

const SOCIOS = [
  { name: "Dr. J. Mendoza", role: "Socio fundador", spec: "Derecho corporativo, societario e inmobiliario", cab: "CAL N.° ______" },
  { name: "Dr. Rioja", role: "Socio", spec: "Derecho laboral, contratos y litigios", cab: "CAL N.° ______" },
];

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
        active ? "border-[#C5A059] bg-[#C5A059]/15 text-white" : "border-white/15 text-slate-200 hover:border-[#C5A059]/60"
      }`}
    >
      <span className="flex items-center justify-between gap-2">
        {children}
        {active && <Check className="h-4 w-4 shrink-0 text-[#C5A059]" />}
      </span>
    </button>
  );
}

function Evaluator() {
  const [step, setStep] = useState(1);
  const [area, setArea] = useState("");
  const [perfil, setPerfil] = useState("");
  const [urgencia, setUrgencia] = useState("");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");

  const message =
    `Hola, soy ${nombre.trim()}. Quisiera una evaluación de mi caso con Mendoza & Rioja Abogados.\n` +
    `Área: ${area}\nPerfil: ${perfil}\nTipo de atención: ${urgencia}\n` +
    `Les agradezco indicarme los siguientes pasos.`;

  const next = () => {
    if (step === 1 && !area) return setError("Elija un área para continuar.");
    if (step === 2 && (!perfil || !urgencia)) return setError("Elija su perfil y el tipo de atención.");
    setError("");
    setStep(step + 1);
  };

  const send = () => {
    if (nombre.trim().length < 2) return setError("Escriba su nombre para armar el mensaje.");
    setError("");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#C5A059]/30 bg-slate-900 p-6 shadow-xl sm:p-10">
      <div className="mb-6 flex items-center gap-2" aria-label={`Paso ${step} de 3`}>
        {[1, 2, 3].map((n) => (
          <div key={n} className={`h-1.5 flex-1 rounded-full ${n <= step ? "bg-[#C5A059]" : "bg-white/15"}`} />
        ))}
      </div>

      {step === 1 && (
        <div>
          <h3 className="font-serif text-2xl text-white">¿Sobre qué tema necesita asesoría?</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {AREA_OPTS.map((o) => (
              <Chip key={o} active={area === o} onClick={() => setArea(o)}>{o}</Chip>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-white">¿Quién consulta?</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PERFIL_OPTS.map((o) => (
                <Chip key={o} active={perfil === o} onClick={() => setPerfil(o)}>{o}</Chip>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-serif text-2xl text-white">¿Qué tan urgente es?</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {URG_OPTS.map((o) => (
                <Chip key={o} active={urgencia === o} onClick={() => setUrgencia(o)}>{o}</Chip>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3 className="font-serif text-2xl text-white">Último paso: ¿cómo se llama?</h3>
          <label htmlFor="nombre" className="sr-only">Su nombre</label>
          <input
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre y apellido"
            className="mt-5 w-full rounded-lg border border-white/15 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 focus:border-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40"
          />
          <div className="mt-4 rounded-lg bg-white/5 p-4 text-sm leading-relaxed text-slate-300">
            <p className="mb-1 font-medium text-white">Resumen que enviaremos por WhatsApp</p>
            <p>{area} · {perfil} · {urgencia}</p>
          </div>
        </div>
      )}

      {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => { setError(""); setStep(step - 1); }}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <ArrowLeft className="h-4 w-4" /> Atrás
          </button>
        ) : <span />}
        {step < 3 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3 font-semibold text-slate-900 transition hover:bg-[#d4b370] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Continuar <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={send}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3 font-semibold text-slate-900 transition hover:bg-[#d4b370] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-5 w-5" /> Enviar evaluación por WhatsApp
          </button>
        )}
      </div>
    </div>
  );
}

export function LawFirmPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen scroll-smooth bg-[#F8FAFC] font-sans text-slate-700 antialiased" style={{ scrollBehavior: "smooth" }}>
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0F172A]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#inicio" className="flex items-center gap-3">
            <img src="/logo-mr.png" alt="Logo Mendoza & Rioja Abogados" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-serif text-base text-white sm:text-lg">Mendoza &amp; Rioja Abogados</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-slate-300 transition hover:text-[#C5A059]">{n.label}</a>
            ))}
          </nav>
          <a
            href="#evaluador"
            className="hidden items-center gap-2 rounded-lg bg-[#C5A059] px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-[#d4b370] lg:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" /> Agendar Consulta
          </a>
          <button
            type="button"
            className="rounded-md p-2 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-white/10 bg-[#0F172A] px-4 pb-5 lg:hidden">
            <nav className="flex flex-col" aria-label="Móvil">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/5 py-3 text-slate-200">{n.label}</a>
              ))}
            </nav>
            <a
              href="#evaluador"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-4 py-3 font-semibold text-slate-900"
            >
              <CalendarCheck className="h-4 w-4" /> Agendar Consulta
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className="relative overflow-hidden bg-[#0F172A] pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-10 h-[28rem] w-[28rem] rounded-full border border-[#C5A059]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-24 h-[20rem] w-[20rem] rounded-full border border-[#C5A059]/10"
          />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 px-4 py-1.5 text-sm text-[#C5A059]">
              <Landmark className="h-4 w-4" /> Estudio jurídico en San Isidro, Lima
            </p>
            <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Evite el conflicto antes de que cueste su patrimonio.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Prevención de contingencias legales, derecho corporativo y saneamiento inmobiliario para empresas,
              juntas de propietarios y familias en San Isidro. Atención directa de los socios.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#evaluador"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-7 py-4 font-semibold text-slate-900 transition hover:bg-[#d4b370] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Evaluar mi caso ahora <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href={waLink("Hola, quisiera una consulta con Mendoza & Rioja Abogados.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:border-[#C5A059] hover:text-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp Directo
              </a>
            </div>
          </div>
        </section>

        {/* Autoridad */}
        <section aria-label="Respaldo del estudio" className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-slate-200 lg:grid-cols-4">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center bg-white px-4 py-8 text-center">
                <Icon className="mb-3 h-6 w-6 text-[#C5A059]" />
                <p className="font-serif text-2xl text-[#0F172A] sm:text-3xl">{value}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Áreas */}
        <section id="areas" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl text-[#0F172A] sm:text-4xl">Áreas de práctica</h2>
            <p className="mt-4 text-lg text-slate-600">
              Seis frentes legales para proteger su empresa, su inmueble y su tranquilidad.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-7 transition hover:border-[#C5A059]">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#0F172A] text-[#C5A059]">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="font-serif text-xl text-[#0F172A]">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid items-center gap-6 rounded-xl bg-[#0F172A] p-8 sm:p-10 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-serif text-2xl text-white">Atención especializada para startups, juntas de propietarios y asociaciones</h3>
              <ul className="mt-5 flex flex-wrap gap-3 text-sm text-slate-200">
                {[
                  [Rocket, "Startups"],
                  [Building2, "Juntas de propietarios"],
                  [Users, "Asociaciones"],
                  [Landmark, "Arbitrajes"],
                ].map(([Icon, t]) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 px-4 py-2">
                    <Icon className="h-4 w-4 text-[#C5A059]" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={waLink("Hola, represento a una startup / junta de propietarios / asociación y quisiera asesoría.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3 font-semibold text-slate-900 hover:bg-[#d4b370]"
            >
              <MessageCircle className="h-5 w-5" /> Consultar ahora
            </a>
          </div>
        </section>

        {/* Evaluador */}
        <section id="evaluador" className="bg-[#0F172A] px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-serif text-3xl text-white sm:text-4xl">Evaluador de consulta legal en 3 pasos</h2>
            <p className="mt-4 text-lg text-slate-300">
              Responda tres preguntas y los socios recibirán su caso por WhatsApp, ya ordenado.
            </p>
          </div>
          <Evaluator />
        </section>

        {/* Socios */}
        <section id="socios" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl text-[#0F172A] sm:text-4xl">Respaldo directo de nuestros socios</h2>
            <p className="mt-4 text-lg text-slate-600">
              Su caso lo conduce un socio, no un intermediario. Conozca a quienes responderán por su asesoría.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SOCIOS.map((s) => (
              <article key={s.name} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:flex-row">
                <div
                  className="flex aspect-[4/5] w-full shrink-0 flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400 sm:w-48"
                  role="img"
                  aria-label={`Espacio reservado para la fotografía oficial de ${s.name}`}
                >
                  <UserRound className="h-14 w-14" strokeWidth={1.25} />
                  <span className="px-4 text-center text-xs">Fotografía oficial</span>
                </div>
                <div className="flex flex-col justify-center p-6">
                  <h3 className="font-serif text-2xl text-[#0F172A]">{s.name}</h3>
                  <p className="mt-1 text-sm font-medium text-amber-700">{s.role}</p>
                  <p className="mt-3 text-slate-600">{s.spec}</p>
                  <p className="mt-4 border-t border-slate-200 pt-3 text-sm text-slate-500">{s.cab}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="bg-white px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl text-[#0F172A] sm:text-4xl">Visítenos en San Isidro</h2>
              <p className="mt-4 text-lg text-slate-600">
                Atendemos con cita previa. Escríbanos y coordinamos el horario que le convenga.
              </p>
              <a
                href={waLink("Hola, quisiera agendar una cita en las oficinas de San Isidro.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-6 py-3 font-semibold text-white hover:bg-slate-800"
              >
                <MessageCircle className="h-5 w-5 text-[#C5A059]" /> Agendar por WhatsApp
              </a>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <div>
                    <p className="font-medium text-[#0F172A]">Av. Salaverry 2409, Of. 301, Torre A</p>
                    <p className="text-slate-600">San Isidro, Lima, Perú</p>
                    <a
                      href={MAPS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#C5A059] px-4 py-2 text-sm font-semibold text-[#0F172A] transition hover:bg-[#C5A059]"
                    >
                      Abrir en Google Maps <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <div className="space-y-1">
                    <a href="mailto:contacto@mendozariojaabogados.com" className="block break-all text-slate-700 hover:text-amber-700">contacto@mendozariojaabogados.com</a>
                    <a href="mailto:j.mendoza@mendozariojaabogados.com" className="block break-all text-slate-700 hover:text-amber-700">j.mendoza@mendozariojaabogados.com</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <a href={waLink("Hola, quisiera hacer una consulta.")} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-amber-700">
                    {WA_NUMBER_TXT}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <p className="text-slate-700">Lunes a viernes, con cita previa</p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F172A] px-4 py-10 text-center text-sm text-slate-400 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-mr.png" alt="Logo Mendoza & Rioja Abogados" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-serif text-base text-white">Mendoza &amp; Rioja Abogados</span>
          </div>
            <div className="text-center sm:text-right">
            <p>© {new Date().getFullYear()} Mendoza &amp; Rioja Abogados. San Isidro, Lima, Perú.</p>
            <p className="mt-1 text-xs text-slate-500">Propuesta de Diseño Web · Vista Previa</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a
        href={waLink("Hola, quisiera una consulta con Mendoza & Rioja Abogados.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#C5A059] text-slate-900 shadow-lg transition hover:bg-[#d4b370] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
