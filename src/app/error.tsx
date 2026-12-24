"use client";

import { SanctuaryStateBackdrop } from "@/shared/components/sanctuaryStateBackdrop";

interface GlobalErrorProps {
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <SanctuaryStateBackdrop
      code="500"
      title="Una sombra interrumpió la sala"
      subtitle="Ocurrió un inconveniente momentáneo al abrir esta galería. Puedes intentar nuevamente o regresar al inicio de TENEBRAE."
      backgroundImage="/images/artworks/nocturne-monolith-veil.jpg"
      primaryHref="/es"
      primaryLabel="Regresar a TENEBRAE"
      onRetry={reset}
      retryLabel="Reintentar"
    />
  );
}
