import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Scale,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

interface PracticeArea {
  id: string;
  number: string;
  title: string;
  intakeCategory: string;
  headline: string;
  description: string;
  deliverables: string[];
}

interface Partner {
  initials: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  email: string;
}

const WA = "51935791287";

const ADDRESS =
  "Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A, San Isidro, Lima, Perú";

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`;

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "prevencion",
    number: "01",
    title: "Prevención de Contingencias Legales",
    intakeCategory: "Contratos / Prevención",
    headline: "Blindaje operativo antes de que surja el conflicto.",
    description:
      "Auditamos la estructura contractual, regulatoria y operativa de su empresa o patrimonio familiar para detectar vulnerabilidades silenciosas y neutralizar riesgos financieros antes de que escalen a sede judicial o administrativa.",
    deliverables: [
      "Auditoría integral de riesgos legales y cumplimiento normativo",
      "Protocolos preventivos frente a fiscalizaciones (SUNAFIL, INDECOPI, Municipalidades)",
      "Matrices de control y gobierno corporativo para la toma de decisiones",
    ],
  },
  {
    id: "societario",
    number: "02",
    title: "Asesoría Societaria y Corporativa",
    intakeCategory: "Empresa / Societario",
    headline: "Arquitectura jurídica sólida para el crecimiento empresarial.",
    description:
      "Acompañamos a directorios, gerencias y accionistas en cada etapa de la vida societaria: desde la constitución y pactos de accionistas hasta reorganizaciones complejas, fusiones y sucesión patrimonial.",
    deliverables: [
      "Constitución de sociedades, modificación de estatutos y pactos de accionistas",
      "Redacción y formalización de actas de Junta General y Directorio",
      "Estructuración de vehículos de inversión y gobierno familiar",
    ],
  },
  {
    id: "inmobiliario",
    number: "03",
    title: "Saneamiento de Inmuebles y Asesoría Inmobiliaria",
    intakeCategory: "Inmuebles / Junta de Propietarios",
    headline: "Seguridad registral absoluta sobre cada activo inmobiliario.",
    description:
      "Ejecutamos estudios de títulos exhaustivos y procesos de saneamiento físico-legal ante SUNARP y municipalidades, garantizando transacciones limpias y la plena valorización de propiedades urbanas y comerciales.",
    deliverables: [
      "Estudio de títulos registrales y diagnóstico técnico-legal de predios",
      "Saneamiento de cargas, gravámenes, declaratorias de fábrica e independizaciones",
      "Estructuración de compraventas, arrendamientos comerciales y usufructos",
    ],
  },
  {
    id: "laboral",
    number: "04",
    title: "Recursos Humanos y Derecho Laboral",
    intakeCategory: "Laboral / RR.HH.",
    headline: "Gestión del talento con predictibilidad y paz laboral.",
    description:
      "Diseñamos esquemas de contratación eficientes y políticas internas alineadas con la normativa laboral vigente, protegiendo a la organización frente a contingencias inspectivas y demandas individuales o colectivas.",
    deliverables: [
      "Diseño de contratos laborales, reglamentos internos (RIT) y políticas de compensación",
      "Asistencia estratégica en inspecciones de SUNAFIL y procesos de desvinculación",
      "Auditoría de planillas, tercerización e intermediación laboral",
    ],
  },
  {
    id: "contratos",
    number: "05",
    title: "Elaboración y Revisión de Contratos",
    intakeCategory: "Contratos / Prevención",
    headline: "Cláusulas precisas que resguardan su posición comercial.",
    description:
      "Redactamos y negociamos instrumentos contractuales a la medida de cada operación comercial o civil, eliminando ambigüedades y estableciendo mecanismos claros de ejecución, garantías y salida.",
    deliverables: [
      "Contratos comerciales, suministro, distribución, franquicia y joint venture",
      "Revisión crítica y mitigación de cláusulas abusivas en contratos de terceros",
      "Estructuración de garantías reales, fianzas y penalidades ejecutables",
    ],
  },
  {
    id: "litigios",
    number: "06",
    title: "Solución de Conflictos y Litigios",
    intakeCategory: "Litigios / Otro",
    headline: "Defensa técnica de alta precisión cuando la controversia es inevitable.",
    description:
      "Representamos los intereses de nuestros clientes en negociaciones extrajudiciales, conciliaciones, arbitrajes y procesos judiciales civiles, comerciales y contencioso-administrativos con enfoque estratégico en resultados.",
    deliverables: [
      "Negociación directa y acuerdos transaccionales extrajudiciales",
      "Patrocinio en procesos judiciales civiles, comerciales y constitucionales",
      "Defensa en procedimientos administrativos sancionadores",
    ],
  },
  {
    id: "startups",
    number: "07",
    title: "Startups, Juntas de Propietarios y Asociaciones",
    intakeCategory: "Inmuebles / Junta de Propietarios",
    headline: "Gobernanza ágil para organizaciones modernas y comunidades.",
    description:
      "Brindamos soporte especializado tanto a emprendimientos tecnológicos en ronda de levantamiento de capital como a juntas de propietarios de edificios corporativos y asociaciones civiles que requieren orden institucional.",
    deliverables: [
      "Vesting, acuerdos de fundadores y protección de propiedad intelectual para startups",
      "Constitución, inscripción registral y reglamentos de Juntas de Propietarios",
      "Regularización de consejos directivos y estatutos de asociaciones sin fines de lucro",
    ],
  },
];

const INTAKE_AREAS: string[] = [
  "Empresa / Societario",
  "Inmuebles / Junta de Propietarios",
  "Laboral / RR.HH.",
  "Contratos / Prevención",
  "Litigios / Otro",
];

const PARTNERS: Partner[] = [
  {
    initials: "JM",
    name: "Dr. J. Mendoza",
    role: "Socio Principal · Derecho Corporativo & Prevención",
    focus: "Estrategia Preventiva, Gobierno Societario & Negociación",
    bio: "Lidera la práctica corporativa y de blindaje preventivo del estudio en San Isidro. Su enfoque se centra en anticipar contingencias patrimoniales y estructurar operaciones empresariales de alta complejidad con criterio ejecutivo.",
    email: "j.mendoza@mendozariojaabogados.com",
  },
  {
    initials: "DR",
    name: "Dr. Rioja",
    role: "Socio Principal · Saneamiento Inmobiliario & Litigios",
    focus: "Derecho Inmobiliario, Contratación & Solución de Controversias",
    bio: "Dirige las áreas de saneamiento físico-legal de activos inmobiliarios, contratación civil-comercial y patrocinio estratégico en controversias, asegurando rigor técnico y tutela efectiva del patrimonio de cada cliente.",
    email: "contacto@mendozariojaabogados.com",
  },
];

export function LawFirmPage() {
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState<number>(0);

  // Estado del Evaluador Interactivo de 3 Pasos
  const [intakeStep, setIntakeStep] = useState<number>(1);
  const [selectedArea, setSelectedArea] = useState<string>(
    "Empresa / Societario"
  );
  const [clientProfile, setClientProfile] = useState<string>(
    "Empresa / Junta de Propietarios"
  );
  const [urgencyLevel, setUrgencyLevel] = useState<string>(
    "Asesoría Preventiva"
  );
  const [clientName, setClientName] = useState<string>("");

  const waLink = (msg: string): string =>
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectPracticeForIntake = (areaCategory: string): void => {
    setSelectedArea(areaCategory);
    setIntakeStep(2);
    scrollToSection("evaluador");
  };

  const buildIntakeWhatsAppMessage = (): string => {
    const formattedName = clientName.trim() || "Cliente interesado";
    return [
      "Estimados Dres. Mendoza & Rioja Abogados,",
      "",
      "Solicito una evaluación legal a través de su plataforma web con los siguientes datos:",
      `• Nombre / Representante: ${formattedName}`,
      `• Área Legal: ${selectedArea}`,
      `• Perfil del Solicitante: ${clientProfile}`,
      `• Nivel de Prioridad: ${urgencyLevel}`,
      "",
      "Quedo atento a su disponibilidad para coordinar una consulta.",
    ].join("\n");
  };

  const currentPractice: PracticeArea = PRACTICE_AREAS[selectedPracticeIndex];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A0D14] font-sans antialiased selection:bg-[#C5A059] selection:text-[#0A0D14]">
      {/* BARRA DE NAVEGACIÓN SUPERIOR */}
      <header className="sticky top-0 z-40 bg-[#0A0D14]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="flex items-center gap-3.5 group"
          >
            <img
              src="/logo-mr.png"
              alt="Mendoza & Rioja Abogados"
              className="h-9 w-9 rounded-full object-cover border border-[#C5A059]/50"
            />
            <div className="flex flex-col">
              <span className="font-serif text-white text-lg tracking-tight leading-none">
                Mendoza & Rioja
              </span>
              <span className="uppercase tracking-[0.22em] text-[10px] text-[#C5A059] mt-1 font-medium">
                Abogados · San Isidro
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-slate-300 font-medium">
            <button
              type="button"
              onClick={() => scrollToSection("practicas")}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Áreas de Práctica
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("socios")}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Socios
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("evaluador")}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Evaluador Legal
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ubicacion")}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              San Isidro
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("evaluador")}
              className="hidden sm:inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer"
            >
              Evaluar caso
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO CINEMATOGRÁFICO EDITORIAL */}
      <section
        id="inicio"
        className="relative bg-[#0A0D14] text-white overflow-hidden border-b border-white/10"
      >
        {/* Fotografía arquitectónica de San Isidro / Distrito Financiero con degradado editorial */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14] via-[#0A0D14]/92 to-[#0A0D14]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-[#0A0D14]/60" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 border border-white/15 bg-white/[0.03] px-4 py-1.5 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
              <span className="uppercase tracking-[0.2em] text-xs font-medium text-slate-300">
                Firma Jurídica · Centro Financiero de San Isidro, Lima
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] tracking-tight leading-[1.05] text-white font-normal">
              El mejor litigio es el que{" "}
              <span className="italic text-[#C5A059]">nunca llega a ocurrir.</span>
            </h1>

            <p className="mt-8 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-light">
              Arquitectura legal preventiva, asesoría societaria de alta dirección y
              saneamiento patrimonial inmobiliario. Protegemos empresas, directorios y
              patrimonios privados con rigor técnico antes de que surja el conflicto.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("evaluador")}
                className="inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d3af68] text-[#0A0D14] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
              >
                Evaluar mi caso
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={waLink(
                  "Estimados Dres. Mendoza & Rioja Abogados, deseo realizar una consulta legal."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-white/20 hover:border-[#C5A059] bg-white/[0.02] hover:bg-white/[0.05] text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                WhatsApp Directo
              </a>
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR DE MÉTRICAS MONUMENTALES (ESTILO SPELLBOOK) */}
        <div className="relative border-t border-white/10 bg-[#0A0D14]/85 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-8 md:pr-10">
              <p className="font-serif text-4xl sm:text-5xl text-white tracking-tight">
                1,236<span className="text-[#C5A059]">+</span>
              </p>
              <p className="mt-2 uppercase tracking-[0.2em] text-xs font-medium text-slate-400">
                Proyectos y casos gestionados
              </p>
            </div>

            <div className="py-8 md:px-10">
              <p className="font-serif text-4xl sm:text-5xl text-white tracking-tight">
                196<span className="text-[#C5A059]">+</span>
              </p>
              <p className="mt-2 uppercase tracking-[0.2em] text-xs font-medium text-slate-400">
                Clientes corporativos y particulares satisfechos
              </p>
            </div>

            <div className="py-8 md:pl-10">
              <p className="font-serif text-4xl sm:text-5xl text-white tracking-tight">
                100<span className="text-[#C5A059]">%</span>
              </p>
              <p className="mt-2 uppercase tracking-[0.2em] text-xs font-medium text-slate-400">
                Enfoque Preventivo · San Isidro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORADOR INTERACTIVO DE ÁREAS DE PRÁCTICA (ESTILO LEGORA) */}
      <section
        id="practicas"
        className="py-24 lg:py-32 bg-[#FAF9F6] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-12 border-b border-slate-200 gap-6">
            <div>
              <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#9A7836]">
                Especialización Jurídica
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-[#0A0D14]">
                Cada frente legal.
              </h2>
            </div>
            <p className="text-slate-600 max-w-md text-base leading-relaxed">
              Seleccione un área de práctica para examinar cómo blindamos su
              operación comercial, laboral o patrimonial.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Lista vertical interactiva 01 - 07 */}
            <div className="lg:col-span-5 divide-y divide-slate-200 border-t border-b border-slate-200">
              {PRACTICE_AREAS.map((area: PracticeArea, index: number) => {
                const isSelected = index === selectedPracticeIndex;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedPracticeIndex(index)}
                    className={`w-full text-left py-5 px-4 flex items-center justify-between gap-4 transition-all cursor-pointer group ${
                      isSelected
                        ? "bg-[#0A0D14] text-white"
                        : "bg-transparent hover:bg-slate-200/50 text-[#0A0D14]"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-widest ${
                          isSelected ? "text-[#C5A059]" : "text-slate-400"
                        }`}
                      >
                        {area.number}
                      </span>
                      <span className="font-serif text-lg sm:text-xl tracking-tight leading-snug">
                        {area.title}
                      </span>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? "text-[#C5A059] translate-x-1"
                          : "text-slate-400 group-hover:translate-x-1 group-hover:text-[#0A0D14]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Panel Editorial Dinámico Oscuro */}
            <div className="lg:col-span-7 bg-[#0A0D14] text-white border border-white/10 p-8 sm:p-12 lg:p-14 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <span className="font-serif text-5xl sm:text-6xl text-[#C5A059] leading-none">
                  {currentPractice.number}
                </span>
                <span className="uppercase tracking-[0.2em] text-xs font-medium text-slate-400 border border-white/10 px-3 py-1.5">
                  {currentPractice.intakeCategory}
                </span>
              </div>

              <h3 className="mt-8 font-serif text-3xl sm:text-4xl tracking-tight leading-tight text-white">
                {currentPractice.title}
              </h3>

              <p className="mt-3 text-[#C5A059] font-serif italic text-lg">
                {currentPractice.headline}
              </p>

              <p className="mt-6 text-slate-300 leading-relaxed text-base">
                {currentPractice.description}
              </p>

              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="uppercase tracking-[0.2em] text-xs font-medium text-slate-400 mb-5">
                  Entregables y Soluciones Concretas
                </p>
                <ul className="space-y-3.5">
                  {currentPractice.deliverables.map((item: string) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 text-sm sm:text-base text-slate-200"
                    >
                      <span className="mt-1 h-5 w-5 rounded-full border border-[#C5A059]/60 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#C5A059]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectPracticeForIntake(currentPractice.intakeCategory)
                  }
                  className="inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
                >
                  Consultar sobre esta área
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={waLink(
                    `Estimados Dres. Mendoza & Rioja Abogados, requiero asesoría en el área de: ${currentPractice.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-300 hover:text-[#C5A059] py-2 transition-colors"
                >
                  Consulta rápida vía WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EVALUADOR DE CONSULTA LEGAL EN 3 PASOS (INTERACTIVE INTAKE) */}
      <section
        id="evaluador"
        className="py-24 lg:py-32 bg-[#0F172A] text-white border-b border-white/10"
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#C5A059]">
              Filtro Ejecutivo · Atención Directa
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight leading-[1.1] text-white">
              Evaluador de Consulta Legal
            </h2>
            <p className="mt-4 text-slate-300 text-base leading-relaxed">
              Califique su requerimiento en menos de 30 segundos para canalizar su
              caso directamente con nuestros socios en San Isidro vía WhatsApp.
            </p>
          </div>

          {/* Tarjeta del Evaluador */}
          <div className="mt-12 bg-[#0A0D14] border border-white/15 p-6 sm:p-10 lg:p-12 shadow-2xl">
            {/* Indicador de pasos y barra de progreso dorada */}
            <div className="mb-10">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] font-medium mb-3">
                <span className="text-[#C5A059]">Paso {intakeStep} de 3</span>
                <span className="text-slate-400">
                  {intakeStep === 1 && "Materia Jurídica"}
                  {intakeStep === 2 && "Perfil y Prioridad"}
                  {intakeStep === 3 && "Envío Directo a Socios"}
                </span>
              </div>
              <div className="w-full h-1 bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#C5A059] transition-all duration-500"
                  style={{ width: `${(intakeStep / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* PASO 1: SELECCIÓN DEL ÁREA LEGAL */}
            {intakeStep === 1 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  1. ¿En qué frente legal requiere respaldo?
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Seleccione la especialidad que mejor describe su consulta.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {INTAKE_AREAS.map((area: string) => {
                    const active = selectedArea === area;
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setSelectedArea(area)}
                        className={`p-5 border text-left flex items-center justify-between transition-all cursor-pointer ${
                          active
                            ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                            : "border-white/10 bg-white/[0.02] hover:border-white/30 text-slate-300"
                        }`}
                      >
                        <span className="font-medium text-sm sm:text-base">
                          {area}
                        </span>
                        <span
                          className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                            active
                              ? "border-[#C5A059] bg-[#C5A059] text-[#0A0D14]"
                              : "border-white/25"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIntakeStep(2)}
                    className="inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
                  >
                    Continuar al Paso 2
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2: PERFIL DEL SOLICITANTE Y NIVEL DE PRIORIDAD */}
            {intakeStep === 2 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  2. Defina su perfil y el nivel de urgencia
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Área seleccionada:{" "}
                  <span className="text-[#C5A059] font-medium">
                    {selectedArea}
                  </span>
                </p>

                <div className="mt-7">
                  <label className="block uppercase tracking-[0.2em] text-xs font-medium text-slate-400 mb-3">
                    Perfil del Solicitante
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        label: "Empresa / Junta de Propietarios",
                        desc: "Personas jurídicas, directorios, startups o edificios",
                        icon: Building2,
                      },
                      {
                        label: "Persona Natural",
                        desc: "Patrimonio personal, contratos o defensa individual",
                        icon: User,
                      },
                    ].map((profile) => {
                      const IconComponent = profile.icon;
                      const active = clientProfile === profile.label;
                      return (
                        <button
                          key={profile.label}
                          type="button"
                          onClick={() => setClientProfile(profile.label)}
                          className={`p-5 border text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                              : "border-white/10 bg-white/[0.02] hover:border-white/30 text-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <IconComponent
                              className={`w-5 h-5 ${
                                active ? "text-[#C5A059]" : "text-slate-400"
                              }`}
                            />
                            {active && (
                              <Check className="w-4 h-4 text-[#C5A059]" />
                            )}
                          </div>
                          <p className="mt-3 font-medium text-base text-white">
                            {profile.label}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {profile.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-7">
                  <label className="block uppercase tracking-[0.2em] text-xs font-medium text-slate-400 mb-3">
                    Nivel de Prioridad
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        label: "Asesoría Preventiva",
                        desc: "Planificación, revisión contractual o diagnóstico",
                        icon: ShieldCheck,
                      },
                      {
                        label: "Caso Urgente",
                        desc: "Notificación en curso, fiscalización o conflicto activo",
                        icon: Clock,
                      },
                    ].map((priority) => {
                      const IconComponent = priority.icon;
                      const active = urgencyLevel === priority.label;
                      return (
                        <button
                          key={priority.label}
                          type="button"
                          onClick={() => setUrgencyLevel(priority.label)}
                          className={`p-5 border text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                              : "border-white/10 bg-white/[0.02] hover:border-white/30 text-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <IconComponent
                              className={`w-5 h-5 ${
                                active ? "text-[#C5A059]" : "text-slate-400"
                              }`}
                            />
                            {active && (
                              <Check className="w-4 h-4 text-[#C5A059]" />
                            )}
                          </div>
                          <p className="mt-3 font-medium text-base text-white">
                            {priority.label}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {priority.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setIntakeStep(1)}
                    className="text-xs uppercase tracking-[0.2em] text-slate-400 hover:text-white py-3 cursor-pointer"
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setIntakeStep(3)}
                    className="inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
                  >
                    Continuar al Paso 3
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 3: NOMBRE DEL CLIENTE Y ENVÍO POR WHATSAPP */}
            {intakeStep === 3 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  3. Identificación y envío directo a nuestros socios
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Su resumen estructurado será enviado directamente al WhatsApp
                  ejecutivo del estudio (+51 935 791 287).
                </p>

                <div className="mt-6">
                  <label
                    htmlFor="client-name-input"
                    className="block uppercase tracking-[0.2em] text-xs font-medium text-slate-300 mb-2.5"
                  >
                    Su Nombre Completo o Razón Social
                  </label>
                  <input
                    id="client-name-input"
                    type="text"
                    value={clientName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setClientName(e.target.value)
                    }
                    placeholder="Ej. Carlos Paredes / Inversiones del Pacífico S.A.C."
                    className="w-full bg-white/[0.04] border border-white/20 focus:border-[#C5A059] focus:outline-none px-4 py-3.5 text-white placeholder:text-slate-500 text-base"
                  />
                </div>

                {/* Resumen de la evaluación */}
                <div className="mt-6 bg-white/[0.02] border border-white/10 p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="block uppercase tracking-[0.18em] text-[10px] text-slate-400">
                      Área Legal
                    </span>
                    <span className="mt-1 block text-white font-medium">
                      {selectedArea}
                    </span>
                  </div>
                  <div>
                    <span className="block uppercase tracking-[0.18em] text-[10px] text-slate-400">
                      Perfil
                    </span>
                    <span className="mt-1 block text-white font-medium">
                      {clientProfile}
                    </span>
                  </div>
                  <div>
                    <span className="block uppercase tracking-[0.18em] text-[10px] text-slate-400">
                      Prioridad
                    </span>
                    <span className="mt-1 block text-[#C5A059] font-medium">
                      {urgencyLevel}
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setIntakeStep(2)}
                    className="text-xs uppercase tracking-[0.2em] text-slate-400 hover:text-white py-3 text-left cursor-pointer"
                  >
                    ← Modificar datos
                  </button>

                  <a
                    href={waLink(buildIntakeWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar evaluación por WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN EJECUTIVA DE SOCIOS (ESTILO OUR VISION DE LEGORA) */}
      <section
        id="socios"
        className="py-24 lg:py-32 bg-[#FAF9F6] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#9A7836]">
              Dirección & Respaldo Directivo
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-[#0A0D14]">
              Criterio ejercido directamente por sus socios.
            </h2>
            <p className="mt-5 text-slate-600 text-lg leading-relaxed">
              En Mendoza & Rioja Abogados cada estrategia es diseñada y supervisada
              personalmente por nuestros socios principales, sin intermediarios ni
              delegación impersonal.
            </p>
          </div>

          <div className="mt-14 space-y-8">
            {PARTNERS.map((partner: Partner) => (
              <article
                key={partner.name}
                className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-all hover:border-[#C5A059]"
              >
                {/* Marco reservado para fotografía corporativa oficial */}
                <div className="lg:col-span-4 bg-[#0A0D14] text-white p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 relative min-h-[290px]">
                  <div className="flex items-center justify-between">
                    <span className="uppercase tracking-[0.2em] text-[10px] text-[#C5A059] font-medium">
                      Socio Principal
                    </span>
                    <Scale className="w-4 h-4 text-[#C5A059]/70" />
                  </div>

                  {/* Monograma editorial y marco limpio para retrato */}
                  <div className="my-6 flex flex-col items-center justify-center text-center border border-dashed border-white/20 py-10 px-6 bg-white/[0.02]">
                    <div className="h-20 w-20 rounded-full border border-[#C5A059]/60 flex items-center justify-center font-serif text-3xl text-[#C5A059] tracking-wider">
                      {partner.initials}
                    </div>
                    <span className="mt-4 uppercase tracking-[0.2em] text-[10px] text-slate-400">
                      Retrato Corporativo Oficial
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 uppercase tracking-[0.18em]">
                    <span>San Isidro · Lima</span>
                    <span className="text-[#C5A059]">M&R</span>
                  </div>
                </div>

                {/* Columna Editorial Ejecutiva */}
                <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-slate-200">
                      <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#9A7836]">
                        {partner.role}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Atención Ejecutiva Directa
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-3xl sm:text-4xl text-[#0A0D14] tracking-tight">
                      {partner.name}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-slate-800">
                      Especialidad: {partner.focus}
                    </p>

                    <p className="mt-5 text-slate-600 leading-relaxed text-base">
                      {partner.bio}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <a
                      href={`mailto:${partner.email}`}
                      className="inline-flex items-center gap-2.5 text-sm text-[#0A0D14] hover:text-[#9A7836] font-medium transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#C5A059]" />
                      {partner.email}
                    </a>

                    <a
                      href={waLink(
                        `Estimado ${partner.name}, deseo solicitar una reunión de consulta legal.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#0A0D14] hover:text-[#9A7836] transition-colors"
                    >
                      Agendar con el socio
                      <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. UBICACIÓN EN SAN ISIDRO & CONTACTO EJECUTIVO */}
      <section
        id="ubicacion"
        className="py-24 lg:py-28 bg-[#0A0D14] text-white border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#C5A059]">
                Sede Principal · Centro Financiero
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight leading-[1.1] text-white">
                San Isidro, Lima.
              </h2>
              <p className="mt-5 text-slate-300 text-base leading-relaxed max-w-xl">
                Atendemos previa cita en nuestras oficinas ubicadas en el eje
                corporativo de San Isidro, así como mediante sesiones ejecutivas
                virtuales para clientes nacionales e internacionales.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" />
                  <div>
                    <p className="uppercase tracking-[0.18em] text-xs text-slate-400 font-medium">
                      Dirección Oficial
                    </p>
                    <p className="mt-1 text-white text-base">{ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" />
                  <div>
                    <p className="uppercase tracking-[0.18em] text-xs text-slate-400 font-medium">
                      Correos Oficiales
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href="mailto:contacto@mendozariojaabogados.com"
                        className="text-white hover:text-[#C5A059] transition-colors text-base"
                      >
                        contacto@mendozariojaabogados.com
                      </a>
                      <a
                        href="mailto:j.mendoza@mendozariojaabogados.com"
                        className="text-slate-300 hover:text-[#C5A059] transition-colors text-base"
                      >
                        j.mendoza@mendozariojaabogados.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Users className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" />
                  <div>
                    <p className="uppercase tracking-[0.18em] text-xs text-slate-400 font-medium">
                      Línea Directa & WhatsApp
                    </p>
                    <a
                      href={waLink(
                        "Estimados Dres. Mendoza & Rioja Abogados, deseo coordinar una cita en sus oficinas de San Isidro."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-white hover:text-[#C5A059] transition-colors text-base"
                    >
                      +51 935 791 287
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta Ejecutiva de Ubicación y Google Maps */}
            <div className="lg:col-span-6">
              <div className="bg-[#0F172A] border border-white/15 p-8 sm:p-12">
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <FileCheck2 className="w-5 h-5 text-[#C5A059]" />
                    <span className="uppercase tracking-[0.2em] text-xs font-medium text-slate-300">
                      Coordenadas Corporativas
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#C5A059]">
                    OF. 301 · TORRE A
                  </span>
                </div>

                <div className="mt-8">
                  <p className="font-serif text-2xl sm:text-3xl text-white leading-snug">
                    Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A
                  </p>
                  <p className="mt-2 text-slate-400 text-sm uppercase tracking-[0.18em]">
                    San Isidro · Lima, Perú
                  </p>
                </div>

                <div className="mt-8 p-5 bg-[#0A0D14] border border-white/10 text-sm text-slate-300 leading-relaxed">
                  Acceso inmediato desde Av. Salaverry y Av. Javier Prado Oeste.
                  Estacionamiento disponible para clientes previa coordinación de
                  cita.
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all"
                  >
                    <MapPin className="w-4 h-4" />
                    Abrir en Google Maps
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection("evaluador")}
                    className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#C5A059] text-white px-6 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all cursor-pointer"
                  >
                    Agendar Cita
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER MINIMALISTA */}
      <footer className="bg-[#0A0D14] text-slate-400 py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
            <div className="flex items-center gap-4">
              <img
                src="/logo-mr.png"
                alt="Mendoza & Rioja Abogados"
                className="h-9 w-9 rounded-full object-cover border border-[#C5A059]/50"
              />
              <div>
                <p className="font-serif text-white text-lg leading-none">
                  Mendoza & Rioja Abogados
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  {ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs">
              <a
                href="mailto:contacto@mendozariojaabogados.com"
                className="hover:text-[#C5A059] transition-colors"
              >
                contacto@mendozariojaabogados.com
              </a>
              <span className="text-white/20">|</span>
              <a
                href="mailto:j.mendoza@mendozariojaabogados.com"
                className="hover:text-[#C5A059] transition-colors"
              >
                j.mendoza@mendozariojaabogados.com
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-slate-500">
              © {new Date().getFullYear()} Mendoza & Rioja Abogados. Todos los
              derechos reservados.
            </p>
            <p className="uppercase tracking-[0.2em] text-[#C5A059] font-medium">
              Propuesta de Diseño Web · Vista Previa
            </p>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DISCRETO DE WHATSAPP */}
      <a
        href={waLink(
          "Estimados Dres. Mendoza & Rioja Abogados, deseo realizar una consulta legal."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp a Mendoza & Rioja Abogados"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 bg-[#0A0D14] hover:bg-[#141a26] text-white border border-[#C5A059]/60 px-4 py-3 shadow-2xl transition-all group"
      >
        <span className="h-2 w-2 rounded-full bg-[#C5A059] animate-pulse" />
        <MessageCircle className="w-4 h-4 text-[#C5A059]" />
        <span className="text-xs uppercase tracking-[0.18em] font-medium hidden sm:inline">
          WhatsApp Directo
        </span>
      </a>
    </div>
  );
}
