import { createFileRoute } from "@tanstack/react-router";
import { LawFirmPage } from "@/components/LawFirmPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mendoza & Rioja Abogados | Estudio Jurídico en San Isidro" },
      { name: "description", content: "Asesoría legal corporativa, prevención de contingencias, derecho laboral y saneamiento inmobiliario en San Isidro, Lima." },
      { property: "og:title", content: "Mendoza & Rioja Abogados | Estudio Jurídico en San Isidro" },
      { property: "og:description", content: "Asesoría legal corporativa, prevención de contingencias, derecho laboral y saneamiento inmobiliario en San Isidro, Lima." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LawFirmPage,
});
