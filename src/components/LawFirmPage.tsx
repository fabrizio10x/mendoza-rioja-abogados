import React, { useState, useEffect, useRef } from "react";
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
  Pause,
  Play,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

interface HeroSlide {
  url: string;
  alt: string;
  caption: string;
}

interface PracticeArea {
  id: string;
  number: string;
  title: string;
  intakeCategory: string;
  headline: string;
  description: string;
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
}

interface Partner {
  initials: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  email: string;
}

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
  goldGradient?: boolean;
  className?: string;
}

const WA = "51935791287";

const ADDRESS =
  "Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A, San Isidro, Lima, Perú";

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`;

const HERO_SLIDES: HeroSlide[] = [
  {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85",
    alt: "Torres corporativas en el centro financiero de San Isidro",
    caption: "Centro Financiero · San Isidro",
  },
  {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85",
    alt: "Sala de directorio ejecutivo de arquitectura moderna",
    caption: "Gobierno Corporativo & Directorios",
  },
  {
    url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2200&q=85",
    alt: "Revisión y firma ejecutiva de contratos empresariales",
    caption: "Blindaje Contractual Preventivo",
  },
  {
    url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2200&q=85",
    alt: "Arquitectura inmobiliaria contemporánea y activos patrimoniales",
    caption: "Saneamiento & Activos Inmobiliarios",
  },
];

const HERO_PHRASES: string[] = [
  "sus contratos empresariales.",
  "su patrimonio inmobiliario.",
  "su gestión laboral.",
  "su junta de propietarios.",
];

const TICKER_ITEMS: string[] = [
  "DERECHO CORPORATIVO",
  "SANEAMIENTO INMOBILIARIO",
  "PREVENCIÓN DE CONTINGENCIAS",
  "SAN ISIDRO",
  "JUNTAS DE PROPIETARIOS",
  "LITIGIOS Y ARBITRAJE",
];

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "prevencion",
    number: "01",
    title: "Prevención de Contingencias Legales",
    intakeCategory: "Contratos / Prevención",
    headline: "Blindaje operativo antes de que surja el conflicto.",
    description:
      "Auditamos contratos y procesos internos para neutralizar riesgos legales y fiscalizaciones antes de que afecten su flujo financiero.",
    deliverables: [
      "Auditoría integral de riesgos y cumplimiento normativo",
      "Protocolos preventivos ante SUNAFIL, INDECOPI y Municipalidades",
      "Matrices de control legal para directorios y gerencias",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Dirección ejecutiva y prevención estratégica empresarial",
  },
  {
    id: "societario",
    number: "02",
    title: "Asesoría Societaria y Corporativa",
    intakeCategory: "Empresa / Societario",
    headline: "Arquitectura jurídica sólida para escalar con orden.",
    description:
      "Estructuramos sociedades, pactos de accionistas y reorganizaciones empresariales con seguridad jurídica en cada decisión corporativa.",
    deliverables: [
      "Constitución de sociedades, estatutos y pactos de accionistas",
      "Formalización de actas de Junta General y Directorio",
      "Reorganizaciones societarias y sucesión patrimonial",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Sala de directorio corporativo moderno",
  },
  {
    id: "inmobiliario",
    number: "03",
    title: "Saneamiento de Inmuebles y Asesoría Inmobiliaria",
    intakeCategory: "Inmuebles / Junta de Propietarios",
    headline: "Seguridad registral absoluta sobre cada activo.",
    description:
      "Ejecutamos estudios de títulos y saneamiento físico-legal ante SUNARP para garantizar inversiones limpias y libres de cargas.",
    deliverables: [
      "Estudio de títulos y diagnóstico registral de predios",
      "Levantamiento de cargas, declaratorias de fábrica e independizaciones",
      "Contratos de compraventa, arrendamiento comercial y usufructo",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Arquitectura inmobiliaria moderna y desarrollo urbano",
  },
  {
    id: "laboral",
    number: "04",
    title: "Recursos Humanos y Derecho Laboral",
    intakeCategory: "Laboral / RR.HH.",
    headline: "Gestión del talento con predictibilidad y paz laboral.",
    description:
      "Diseñamos esquemas de contratación y políticas internas que blindan a su empresa frente a contingencias inspectivas y demandas.",
    deliverables: [
      "Contratos laborales, reglamentos internos (RIT) y políticas salariales",
      "Defensa estratégica en inspecciones SUNAFIL y desvinculaciones",
      "Auditoría preventiva de planillas y tercerización",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Reunión ejecutiva de gestión corporativa y recursos humanos",
  },
  {
    id: "contratos",
    number: "05",
    title: "Elaboración y Revisión de Contratos",
    intakeCategory: "Contratos / Prevención",
    headline: "Cláusulas precisas que resguardan su margen comercial.",
    description:
      "Redactamos y negociamos contratos comerciales y civiles a medida, eliminando ambigüedades y asegurando garantías ejecutables.",
    deliverables: [
      "Contratos comerciales, suministro, distribución y joint venture",
      "Revisión crítica y mitigación de riesgos en contratos de terceros",
      "Estructuración de garantías reales, fianzas y penalidades",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Firma y revisión técnica de contratos corporativos",
  },
  {
    id: "litigios",
    number: "06",
    title: "Solución de Conflictos y Litigios",
    intakeCategory: "Litigios / Otro",
    headline: "Defensa técnica de alta precisión en controversias.",
    description:
      "Representamos sus intereses en negociaciones extrajudiciales, arbitrajes y procesos judiciales con foco estricto en resultados.",
    deliverables: [
      "Negociación directa y acuerdos transaccionales extrajudiciales",
      "Patrocinio en procesos civiles, comerciales y contenciosos",
      "Defensa en procedimientos administrativos sancionadores",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Biblioteca jurídica y arquitectura institucional de justicia",
  },
  {
    id: "startups",
    number: "07",
    title: "Startups, Juntas de Propietarios y Asociaciones",
    intakeCategory: "Inmuebles / Junta de Propietarios",
    headline: "Gobernanza ágil para organizaciones y comunidades.",
    description:
      "Formalizamos juntas de propietarios, asociaciones y startups tecnológicas con estatutos claros y respaldo registral inmediato.",
    deliverables: [
      "Constitución, inscripción y reglamentos de Juntas de Propietarios",
      "Acuerdos de fundadores, vesting y propiedad intelectual para startups",
      "Saneamiento de consejos directivos y estatutos de asociaciones",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Edificio corporativo contemporáneo y gobernanza empresarial",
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
    bio: "Dirige la práctica corporativa y de blindaje preventivo en San Isidro, anticipando riesgos patrimoniales para directorios y empresas.",
    email: "j.mendoza@mendozariojaabogados.com",
  },
  {
    initials: "DR",
    name: "Dr. Rioja",
    role: "Socio Principal · Saneamiento Inmobiliario & Litigios",
    focus: "Derecho Inmobiliario, Contratación & Solución de Controversias",
    bio: "Lidera el saneamiento físico-legal de activos inmobiliarios, contratación comercial y patrocinio estratégico en controversias complejas.",
    email: "contacto@mendozariojaabogados.com",
  },
];

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  label,
  duration = 1600,
  goldGradient = false,
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let animationFrameId: number;
    let startTime: number | null = null;

    const step = (timestamp: number): void => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [hasStarted, end, duration]);

  return (
    <div ref={containerRef} className={className}>
      <p
        className={`font-serif text-4xl sm:text-5xl lg:text-[56px] tracking-tight tabular-nums leading-none ${
          goldGradient
            ? "bg-gradient-to-r from-[#E5C785] via-[#C5A059] to-[#9A7B3E] bg-clip-text text-transparent"
            : "text-white"
        }`}
      >
        {prefix}
        {count.toLocaleString("en-US")}
        {!goldGradient ? (
          <span className="text-[#C5A059]">{suffix}</span>
        ) : (
          suffix
        )}
      </p>
      <p className="mt-3 uppercase tracking-[0.2em] text-xs font-medium text-slate-400">
        {label}
      </p>
    </div>
  );
}

export function LawFirmPage() {
  // Estados dinámicos del Hero (Galería rotativa + Frase cambiante)
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(0);
  const [heroPhraseIndex, setHeroPhraseIndex] = useState<number>(0);

  // Estado del Explorador Interactivo de Áreas de Práctica
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState<number>(0);
  const [isPracticeAutoPlay, setIsPracticeAutoPlay] = useState<boolean>(true);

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

  // Rotación automática de imágenes del Hero cada 4 segundos
  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setHeroSlideIndex((prev: number) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => {
      window.clearInterval(slideTimer);
    };
  }, []);

  // Rotación automática de frase clave dorada del Hero cada 3 segundos
  useEffect(() => {
    const phraseTimer = window.setInterval(() => {
      setHeroPhraseIndex((prev: number) => (prev + 1) % HERO_PHRASES.length);
    }, 3000);
    return () => {
      window.clearInterval(phraseTimer);
    };
  }, []);

  // Rotación opcional automática de las 7 áreas de práctica cada 5.5 segundos
  useEffect(() => {
    if (!isPracticeAutoPlay) return;
    const practiceTimer = window.setInterval(() => {
      setSelectedPracticeIndex(
        (prev: number) => (prev + 1) % PRACTICE_AREAS.length
      );
    }, 5500);
    return () => {
      window.clearInterval(practiceTimer);
    };
  }, [isPracticeAutoPlay]);

  const waLink = (msg: string): string =>
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleManualPracticeSelect = (index: number): void => {
    setSelectedPracticeIndex(index);
    setIsPracticeAutoPlay(false);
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
  const currentSlide: HeroSlide = HERO_SLIDES[heroSlideIndex];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A0D14] font-sans antialiased selection:bg-[#C5A059] selection:text-[#0A0D14]">
      {/* Animaciones CSS puras para marquesina y transiciones */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes phraseSwap {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 32s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .animate-phrase-swap {
          animation: phraseSwap 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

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
              className="h-9 w-9 rounded-full object-cover border border-[#C5A059]/50 transition-transform duration-300 group-hover:scale-105"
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
              onClick={() => scrollToSection("evaluador")}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Evaluador Legal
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
              onClick={() => scrollToSection("ubicacion")}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              San Isidro
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("evaluador")}
            className="group inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer"
          >
            Evaluar caso
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </header>

      {/* 1. PORTADA (HERO) DINÁMICA CON IMÁGENES ROTATIVAS Y TEXTO CAMBIANTE */}
      <section
        id="inicio"
        className="relative bg-[#0A0D14] text-white overflow-hidden border-b border-white/10"
      >
        {/* Fondo sutil rotativo con crossfade suave */}
        {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
          <img
            key={slide.url}
            src={slide.url}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover object-center mix-blend-luminosity scale-105 transition-opacity duration-1000 ${
              index === heroSlideIndex ? "opacity-25" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14] via-[#0A0D14]/92 to-[#0A0D14]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-[#0A0D14]/65" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-16 lg:pt-24 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Columna Editorial Izquierda */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 border border-[#C5A059]/35 bg-white/[0.03] px-4 py-1.5 mb-7">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                <span className="uppercase tracking-[0.2em] text-xs font-medium text-slate-300">
                  Firma Jurídica · Centro Financiero de San Isidro
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] tracking-tight leading-[1.08] text-white font-normal">
                El mejor litigio es el que nunca llega a ocurrir en{" "}
                <span
                  key={heroPhraseIndex}
                  className="block sm:inline italic bg-gradient-to-r from-[#E5C785] via-[#C5A059] to-[#9A7B3E] bg-clip-text text-transparent animate-phrase-swap"
                >
                  {HERO_PHRASES[heroPhraseIndex]}
                </span>
              </h1>

              <p className="mt-7 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-light">
                Blindaje legal preventivo, asesoría corporativa y saneamiento
                inmobiliario de alta dirección para proteger su patrimonio antes
                del conflicto.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("evaluador")}
                  className="group inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d3af68] text-[#0A0D14] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer shadow-lg shadow-[#C5A059]/10"
                >
                  Evaluar mi caso
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>

                <a
                  href={waLink(
                    "Estimados Dres. Mendoza & Rioja Abogados, deseo realizar una consulta legal."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 border border-white/20 hover:border-[#C5A059] bg-white/[0.02] hover:bg-white/[0.06] text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059] transition-transform duration-300 group-hover:scale-110" />
                  WhatsApp Directo
                </a>
              </div>
            </div>

            {/* Galería Principal Rotativa con Indicadores Discretos */}
            <div className="lg:col-span-5">
              <div className="border border-[#C5A059]/40 bg-[#0A0D14]/90 p-3 backdrop-blur-sm shadow-2xl">
                <div className="relative h-72 sm:h-80 lg:h-[360px] w-full overflow-hidden border border-white/10 bg-[#0F172A]">
                  {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
                    <img
                      key={slide.url}
                      src={slide.url}
                      alt={slide.alt}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                        index === heroSlideIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/20 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="uppercase tracking-[0.18em] text-[11px] font-medium text-white bg-[#0A0D14]/80 backdrop-blur-sm border border-white/10 px-3 py-1.5">
                      {currentSlide.caption}
                    </span>
                    <span className="font-mono text-xs text-[#C5A059] bg-[#0A0D14]/80 px-2.5 py-1 border border-[#C5A059]/30">
                      0{heroSlideIndex + 1} / 0{HERO_SLIDES.length}
                    </span>
                  </div>
                </div>

                {/* Indicadores discretos inferiores para cambio manual */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((slide: HeroSlide, index: number) => {
                      const active = index === heroSlideIndex;
                      return (
                        <button
                          key={slide.caption}
                          type="button"
                          onClick={() => setHeroSlideIndex(index)}
                          aria-label={`Ver imagen ${index + 1}: ${slide.caption}`}
                          className={`h-1.5 transition-all duration-500 cursor-pointer ${
                            active
                              ? "w-8 bg-[#C5A059]"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Av. Salaverry 2409 · Of. 301
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BARRA SUPERIOR DE NÚMEROS ANIMADOS */}
        <div className="relative border-t border-white/10 bg-[#0A0D14]/90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <AnimatedCounter
              end={1236}
              suffix="+"
              label="Casos y proyectos gestionados"
              duration={1700}
              className="py-8 md:pr-10"
            />

            <AnimatedCounter
              end={196}
              suffix="+"
              label="Clientes corporativos y particulares"
              duration={1500}
              className="py-8 md:px-10"
            />

            <AnimatedCounter
              end={100}
              suffix="%"
              label="Enfoque preventivo"
              duration={1300}
              className="py-8 md:pl-10"
            />
          </div>
        </div>
      </section>

      {/* MARQUESINA EDITORIAL INFINITA */}
      <div className="bg-[#0F172A] border-b border-[#C5A059]/30 py-3.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((loopIndex: number) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {TICKER_ITEMS.map((item: string) => (
                <div key={`${loopIndex}-${item}`} className="flex items-center">
                  <span className="uppercase tracking-[0.24em] text-[11px] font-medium text-slate-200 px-6">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. EXPLORADOR INTERACTIVO DE LOS 7 FRENTES LEGALES */}
      <section
        id="practicas"
        className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-10 border-b border-slate-200 gap-6">
            <div>
              <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#9A7836]">
                Especialización Jurídica
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-[#0A0D14]">
                Cada frente legal.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-slate-600 max-w-sm text-sm sm:text-base leading-relaxed">
                Explore nuestras 7 áreas de práctica o solicite atención directa
                por WhatsApp.
              </p>
              <button
                type="button"
                onClick={() =>
                  setIsPracticeAutoPlay((prev: boolean) => !prev)
                }
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0A0D14] px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-slate-700 font-medium transition-colors cursor-pointer self-start sm:self-auto"
              >
                {isPracticeAutoPlay ? (
                  <>
                    <Pause className="w-3 h-3 text-[#9A7836]" />
                    Auto
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-[#9A7836]" />
                    Pausado
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Lista vertical 01 - 07 */}
            <div className="lg:col-span-5 divide-y divide-slate-200 border-t border-b border-slate-200">
              {PRACTICE_AREAS.map((area: PracticeArea, index: number) => {
                const isSelected = index === selectedPracticeIndex;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => handleManualPracticeSelect(index)}
                    className={`w-full text-left py-4.5 px-4 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer group ${
                      isSelected
                        ? "bg-[#0A0D14] text-white shadow-md"
                        : "bg-transparent hover:bg-slate-200/60 text-[#0A0D14]"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-widest transition-colors ${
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
                          ? "text-[#C5A059] translate-x-1.5"
                          : "text-slate-400 group-hover:translate-x-1.5 group-hover:text-[#0A0D14]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Panel Editorial Dinámico Oscuro */}
            <div className="lg:col-span-7 bg-[#0A0D14] text-white border border-[#C5A059]/30 shadow-2xl overflow-hidden transition-all duration-500">
              <div className="relative h-52 sm:h-60 w-full overflow-hidden border-b border-[#C5A059]/25 bg-[#0F172A]">
                <img
                  key={currentPractice.id}
                  src={currentPractice.imageUrl}
                  alt={currentPractice.imageAlt}
                  className="w-full h-full object-cover object-center opacity-65 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/45 to-transparent" />

                <div className="absolute top-6 left-8 right-8 flex items-center justify-between">
                  <span className="uppercase tracking-[0.2em] text-[11px] font-medium text-white/90 bg-[#0A0D14]/85 backdrop-blur-sm border border-[#C5A059]/40 px-3.5 py-1.5">
                    {currentPractice.intakeCategory}
                  </span>
                  <span className="font-serif text-4xl sm:text-5xl text-[#C5A059] leading-none">
                    {currentPractice.number}
                  </span>
                </div>
              </div>

              <div className="p-8 sm:p-10">
                <h3 className="font-serif text-2xl sm:text-4xl tracking-tight leading-tight text-white">
                  {currentPractice.title}
                </h3>

                <p className="mt-2.5 text-[#C5A059] font-serif italic text-lg">
                  {currentPractice.headline}
                </p>

                <p className="mt-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                  {currentPractice.description}
                </p>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <p className="uppercase tracking-[0.2em] text-xs font-medium text-slate-400 mb-4">
                    Soluciones Concretas
                  </p>
                  <ul className="space-y-3">
                    {currentPractice.deliverables.map((item: string) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-slate-200"
                      >
                        <span className="mt-0.5 h-5 w-5 rounded-full border border-[#C5A059]/60 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#C5A059]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectPracticeForIntake(
                        currentPractice.intakeCategory
                      )
                    }
                    className="group inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
                  >
                    Evaluar esta área
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>

                  <a
                    href={waLink(
                      `Estimados Dres. Mendoza & Rioja Abogados, requiero asesoría en el área de: ${currentPractice.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-300 hover:text-[#C5A059] py-2 transition-colors"
                  >
                    WhatsApp directo
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE INTERMEDIO DE IMPACTO CON NÚMEROS ANIMADOS EN DEGRADADO DORADO */}
      <section className="relative bg-[#0A0D14] text-white border-b border-[#C5A059]/30 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2200&q=85"
          alt="Arquitectura jurídica e institucional"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14]/95 via-[#0A0D14]/88 to-[#0A0D14]/95" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="uppercase tracking-[0.22em] text-xs font-medium text-[#C5A059]">
              Respaldo Ejecutivo · Capacidad de Respuesta
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12]">
              Criterio inmediato cuando la operación no puede detenerse.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 border-t border-b border-white/15">
            <AnimatedCounter
              end={24}
              suffix="h"
              label="Tiempo máximo de respuesta inicial"
              duration={1300}
              goldGradient={true}
              className="py-8 md:pr-10"
            />

            <AnimatedCounter
              end={7}
              label="Frentes legales especializados"
              duration={1100}
              goldGradient={true}
              className="py-8 md:px-10"
            />

            <AnimatedCounter
              end={30}
              suffix="+"
              label="Años de respaldo y criterio jurídico combinado"
              duration={1500}
              goldGradient={true}
              className="py-8 md:pl-10"
            />
          </div>
        </div>
      </section>

      {/* 3. EVALUADOR DE CONSULTA LEGAL EN 3 PASOS (INTERACTIVE INTAKE) */}
      <section
        id="evaluador"
        className="py-20 lg:py-28 bg-[#0F172A] text-white border-b border-white/10"
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#C5A059]">
              Filtro Ejecutivo · Atención Directa
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight leading-[1.1] text-white">
              Evaluador de Consulta Legal
            </h2>
            <p className="mt-3 text-slate-300 text-base leading-relaxed">
              Califique su caso en 3 pasos y envíelo directamente al WhatsApp de
              nuestros socios.
            </p>
          </div>

          <div className="mt-10 bg-[#0A0D14] border border-white/15 hover:border-[#C5A059]/40 transition-colors duration-500 p-6 sm:p-10 lg:p-12 shadow-2xl">
            {/* Barra de progreso dorada */}
            <div className="mb-9">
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

            {/* PASO 1 */}
            {intakeStep === 1 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  1. ¿En qué frente legal requiere respaldo?
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {INTAKE_AREAS.map((area: string) => {
                    const active = selectedArea === area;
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setSelectedArea(area)}
                        className={`group p-5 border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                          active
                            ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                            : "border-white/10 bg-white/[0.02] hover:border-[#C5A059]/50 text-slate-300"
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
                    className="group inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
                  >
                    Continuar al Paso 2
                    <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2 */}
            {intakeStep === 2 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  2. Defina su perfil y nivel de prioridad
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  Área:{" "}
                  <span className="text-[#C5A059] font-medium">
                    {selectedArea}
                  </span>
                </p>

                <div className="mt-6">
                  <label className="block uppercase tracking-[0.2em] text-xs font-medium text-slate-400 mb-3">
                    Perfil del Solicitante
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        label: "Empresa / Junta de Propietarios",
                        desc: "Personas jurídicas, directorios o edificios",
                        icon: Building2,
                      },
                      {
                        label: "Persona Natural",
                        desc: "Patrimonio personal, contratos o defensa",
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
                          className={`group p-5 border text-left transition-all duration-300 cursor-pointer ${
                            active
                              ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                              : "border-white/10 bg-white/[0.02] hover:border-[#C5A059]/50 text-slate-300"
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

                <div className="mt-6">
                  <label className="block uppercase tracking-[0.2em] text-xs font-medium text-slate-400 mb-3">
                    Nivel de Prioridad
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        label: "Asesoría Preventiva",
                        desc: "Planificación, contratos o diagnóstico",
                        icon: ShieldCheck,
                      },
                      {
                        label: "Caso Urgente",
                        desc: "Notificación, fiscalización o conflicto activo",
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
                          className={`group p-5 border text-left transition-all duration-300 cursor-pointer ${
                            active
                              ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                              : "border-white/10 bg-white/[0.02] hover:border-[#C5A059]/50 text-slate-300"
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
                    className="group inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer"
                  >
                    Continuar al Paso 3
                    <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 3 */}
            {intakeStep === 3 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  3. Envío directo a nuestros socios
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  Canalización inmediata al WhatsApp ejecutivo (+51 935 791 287).
                </p>

                <div className="mt-6">
                  <label
                    htmlFor="client-name-input"
                    className="block uppercase tracking-[0.2em] text-xs font-medium text-slate-300 mb-2.5"
                  >
                    Nombre Completo o Razón Social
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
                    className="group inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                    Enviar evaluación por WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN EJECUTIVA DE SOCIOS (COMPACTA CON ESPACIO PARA RETRATO) */}
      <section
        id="socios"
        className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#9A7836]">
              Respaldo Directivo
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight leading-[1.08] text-[#0A0D14]">
              Atención liderada por sus socios.
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              Cada estrategia legal es diseñada y supervisada directamente por
              nuestros socios principales en San Isidro.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PARTNERS.map((partner: Partner) => (
              <article
                key={partner.name}
                className="group bg-white border border-slate-200 hover:border-[#C5A059] transition-all duration-500 overflow-hidden flex flex-col sm:flex-row"
              >
                {/* Marco reservado para retrato oficial */}
                <div className="sm:w-52 shrink-0 bg-[#0A0D14] text-white p-6 flex flex-col items-center justify-center text-center border-b sm:border-b-0 sm:border-r border-slate-200">
                  <div className="w-full border border-dashed border-white/20 group-hover:border-[#C5A059]/60 transition-colors py-8 px-4 flex flex-col items-center justify-center bg-white/[0.02]">
                    <div className="h-16 w-16 rounded-full border border-[#C5A059]/70 flex items-center justify-center font-serif text-2xl text-[#C5A059] transition-transform duration-500 group-hover:scale-105">
                      {partner.initials}
                    </div>
                    <span className="mt-3 uppercase tracking-[0.18em] text-[9px] text-slate-400">
                      Retrato Oficial
                    </span>
                  </div>
                </div>

                {/* Ficha Ejecutiva */}
                <div className="p-7 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <span className="uppercase tracking-[0.18em] text-[11px] font-medium text-[#9A7836]">
                      {partner.role}
                    </span>

                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#0A0D14] tracking-tight">
                      {partner.name}
                    </h3>

                    <p className="mt-1.5 text-xs font-semibold text-slate-700">
                      {partner.focus}
                    </p>

                    <p className="mt-3.5 text-slate-600 leading-relaxed text-sm">
                      {partner.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${partner.email}`}
                      className="inline-flex items-center gap-2 text-xs text-[#0A0D14] hover:text-[#9A7836] font-medium transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                      {partner.email}
                    </a>

                    <a
                      href={waLink(
                        `Estimado ${partner.name}, deseo solicitar una reunión de consulta legal.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#0A0D14] hover:text-[#9A7836]"
                    >
                      Contactar
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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
        className="py-20 lg:py-24 bg-[#0A0D14] text-white border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="uppercase tracking-[0.2em] text-xs font-medium text-[#C5A059]">
                Sede Principal · Centro Financiero
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl tracking-tight leading-[1.1] text-white">
                San Isidro, Lima.
              </h2>
              <p className="mt-4 text-slate-300 text-base leading-relaxed max-w-lg">
                Atención presencial previa cita en el eje corporativo de San
                Isidro y sesiones virtuales para empresas nacionales e
                internacionales.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/10 pt-7">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <p className="uppercase tracking-[0.18em] text-[11px] text-slate-400 font-medium">
                      Dirección Oficial
                    </p>
                    <p className="mt-0.5 text-white text-sm sm:text-base">
                      {ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <p className="uppercase tracking-[0.18em] text-[11px] text-slate-400 font-medium">
                      Correos Oficiales
                    </p>
                    <div className="mt-0.5 flex flex-col gap-0.5 text-sm sm:text-base">
                      <a
                        href="mailto:contacto@mendozariojaabogados.com"
                        className="text-white hover:text-[#C5A059] transition-colors"
                      >
                        contacto@mendozariojaabogados.com
                      </a>
                      <a
                        href="mailto:j.mendoza@mendozariojaabogados.com"
                        className="text-slate-300 hover:text-[#C5A059] transition-colors"
                      >
                        j.mendoza@mendozariojaabogados.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Users className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <p className="uppercase tracking-[0.18em] text-[11px] text-slate-400 font-medium">
                      WhatsApp Directo
                    </p>
                    <a
                      href={waLink(
                        "Estimados Dres. Mendoza & Rioja Abogados, deseo coordinar una cita en sus oficinas de San Isidro."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-white hover:text-[#C5A059] transition-colors text-sm sm:text-base"
                    >
                      +51 935 791 287
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0F172A] border border-white/15 hover:border-[#C5A059]/50 transition-colors duration-500 p-8 sm:p-10">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-2.5">
                    <FileCheck2 className="w-5 h-5 text-[#C5A059]" />
                    <span className="uppercase tracking-[0.2em] text-xs font-medium text-slate-300">
                      Coordenadas Corporativas
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#C5A059]">
                    OF. 301 · TORRE A
                  </span>
                </div>

                <div className="mt-7">
                  <p className="font-serif text-2xl sm:text-3xl text-white leading-snug">
                    Av. Gral. Felipe Salaverry 2409, Oficina 301, Torre A
                  </p>
                  <p className="mt-2 text-slate-400 text-xs uppercase tracking-[0.18em]">
                    San Isidro · Lima, Perú
                  </p>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-4">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0A0D14] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all"
                  >
                    <MapPin className="w-4 h-4" />
                    Abrir en Google Maps
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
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
      <footer className="bg-[#0A0D14] text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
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
                <p className="mt-1.5 text-xs text-slate-400">{ADDRESS}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs">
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

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-slate-500">
              © {new Date().getFullYear()} Mendoza & Rioja Abogados. Todos los
              derechos reservados.
            </p>
            <a
              href="https://cuatroweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 uppercase tracking-[0.2em] text-[#C5A059] hover:text-[#E5C785] font-medium transition-colors"
            >
              Diseñado por CuatroWeb
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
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
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 bg-[#0A0D14] hover:bg-[#141a26] text-white border border-[#C5A059]/60 px-4 py-3 shadow-2xl transition-all duration-300 hover:-translate-y-0.5 group"
      >
        <span className="h-2 w-2 rounded-full bg-[#C5A059] animate-pulse" />
        <MessageCircle className="w-4 h-4 text-[#C5A059] transition-transform duration-300 group-hover:scale-110" />
        <span className="text-xs uppercase tracking-[0.18em] font-medium hidden sm:inline">
          WhatsApp Directo
        </span>
      </a>
    </div>
  );
}
